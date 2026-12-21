import { randomInt } from 'node:crypto';
import { Duplex } from 'node:stream';

import { IO, Packet, REQUEST } from '@novastar/codec';
import {
  type Device,
  InEndpoint,
  type InterfaceDescriptor,
  OutEndpoint,
  type Transfer,
  usb,
} from 'usb';

// NovaLCT 5.9.4, Nova.LCT.Message.Server.ControllerProcessor.dll,
// UsbDeviceEnumerator.GetAllDevice. This pair identifies candidates across
// controller models. A standard mass storage device can share the same IDs.
const VENDOR_ID = 0x0483;
const PRODUCT_ID = 0x5720;
const SCSI_SUBCLASS = 0x06;
const BULK_ONLY_PROTOCOL = 0x50;
const TRANSFER_TYPE_MASK = 0x03;
const DEFAULT_OUT = 0x01;
const DEFAULT_IN = 0x81;

export function matchesIds({ deviceDescriptor }: Device): boolean {
  return deviceDescriptor.idVendor === VENDOR_ID && deviceDescriptor.idProduct === PRODUCT_ID;
}

// NovaLCT 5.9.4, Nova.IO.Communication.UsbController.dll,
// UsbController.FindOurIntfNum and Open. Prefer FF/06/50 across interfaces.
// Unlike the vendor fallback, only try EP01 on an active vendor interface.
// Never claim storage, change configurations or select another alternate setting.
function selectEndpoints(descriptors: InterfaceDescriptor[]) {
  let fallback;
  for (const descriptor of descriptors) {
    const {
      bInterfaceClass,
      bInterfaceSubClass,
      bInterfaceProtocol,
      bAlternateSetting,
      endpoints,
    } = descriptor;
    if (bInterfaceClass !== usb.LIBUSB_CLASS_VENDOR_SPEC || bAlternateSetting !== 0) continue;
    const standard =
      bInterfaceSubClass === SCSI_SUBCLASS && bInterfaceProtocol === BULK_ONLY_PROTOCOL;
    let input;
    let output;
    // FindOurIntfNum keeps the last endpoint in each direction. Restrict its
    // choice to bulk transfers so an extra interrupt endpoint cannot win.
    for (const { bmAttributes, bEndpointAddress, wMaxPacketSize } of endpoints) {
      if (
        (bmAttributes & TRANSFER_TYPE_MASK) !== usb.LIBUSB_TRANSFER_TYPE_BULK ||
        !wMaxPacketSize
      ) {
        continue;
      }
      if (bEndpointAddress & usb.LIBUSB_ENDPOINT_IN) {
        if (standard || bEndpointAddress === DEFAULT_IN) input = bEndpointAddress;
      } else if (standard || bEndpointAddress === DEFAULT_OUT) output = bEndpointAddress;
    }
    if (input === undefined || output === undefined) continue;
    const pair = { descriptor, input, output };
    if (standard) return pair;
    fallback ??= pair;
  }
  return fallback;
}

export function candidates() {
  return usb.getDeviceList().flatMap((device) => {
    try {
      if (!matchesIds(device)) return [];
      const descriptors = device.configDescriptor?.interfaces.flat();
      if (!descriptors || !selectEndpoints(descriptors)) return [];
      const { busNumber, deviceAddress } = device;
      const location = device.portNumbers?.length
        ? device.portNumbers.join('.')
        : 'addr-' + deviceAddress;
      const path = `USB@${busNumber}-${location}`;
      return [{ device, info: { path, busNumber, deviceAddress } }];
    } catch {
      // One device may vanish or deny descriptor access during enumeration.
      return [];
    }
  });
}

// NovaLCT 5.9.4, Nova.IO.Communication.UsbController.dll,
// UsbCmdMaker.MakeWritePackCmd(int, ref byte[]) and UsbController.Write (UDiskMode).
// This is an OUT transfer even when the inner request reads a sender register.
const COMMAND_BYTES = 31;
const COMMAND_BLOCK_BYTES = 16;
const SEND_PACKET = 0xa2;
const PACKET_COUNT = 1;
const OUT_TIMEOUT_MS = 1000;

function command(length: number): Buffer {
  const data = Buffer.alloc(COMMAND_BYTES);
  data.write('USBC');
  data.writeUInt32LE(randomInt(0x7fffffff), 4);
  data.writeUInt32LE(length, 8);
  data[14] = COMMAND_BLOCK_BYTES;
  data[15] = SEND_PACKET;
  data[22] = PACKET_COUNT;
  return data;
}

async function send(output: OutEndpoint, data: Buffer) {
  const actual = await output.transferAsync(data);
  if (actual !== data.length) throw new Error(`Short USB transfer: ${actual}/${data.length}`);
}

async function writePacket(output: OutEndpoint, frame: Buffer, readOnly: boolean) {
  const request = new Packet(frame);
  if (
    request.head !== REQUEST ||
    (readOnly && (request.io !== IO.Read || frame.length !== Packet.baseSize))
  ) {
    throw new Error('Invalid or disallowed NovaStar USB request');
  }
  await send(output, command(frame.length));
  await send(output, frame);
  // UsbController.Write terminates an exact multiple of the endpoint size with a ZLP.
  if (frame.length % output.descriptor.wMaxPacketSize === 0) await send(output, Buffer.alloc(0));
}

/** Open only the vendor interface. No configuration change, driver detach or reset. */
export function openStream(device: Device, readOnly: boolean): Duplex {
  const { interfaces } = device;
  if (interfaces) throw new Error('USB device already open');
  try {
    device.open();
    const pair = selectEndpoints(device.interfaces?.map((item) => item.descriptor) ?? []);
    const iface = device.interfaces?.find((item) => item.descriptor === pair?.descriptor);
    const input = iface?.endpoints.find((ep) => ep.descriptor.bEndpointAddress === pair?.input);
    const output = iface?.endpoints.find((ep) => ep.descriptor.bEndpointAddress === pair?.output);
    if (!iface || !(input instanceof InEndpoint) || !(output instanceof OutEndpoint)) {
      throw new Error('Missing NovaStar USB bulk endpoints');
    }
    output.timeout = OUT_TIMEOUT_MS;
    iface.claim();

    // Keep one cancellable IN transfer. The controller returns AA 55 directly.
    // The codec assembles split responses and owns request timeouts and broadcasts.
    let transfer: Transfer | undefined;
    let reading: Promise<void> | undefined;
    let writing: Promise<void> | undefined;
    const stream = new Duplex({
      read() {
        reading = new Promise<void>((resolve) => {
          const next = input.makeTransfer(0, (error, buffer, length) => {
            transfer = undefined;
            resolve();
            if (stream.destroyed) return;
            if (error) stream.destroy(error);
            else stream.push(buffer.subarray(0, length));
          });
          // A synchronous submit failure leaves no outstanding transfer to cancel.
          next.submit(Buffer.alloc(input.descriptor.wMaxPacketSize));
          transfer = next;
        });
        reading.catch((error) => stream.destroy(error));
      },
      write(frame: Buffer, _encoding, done) {
        writing = writePacket(output, frame, readOnly);
        writing.then(() => done(), done);
      },
      destroy(error, done) {
        const release = async () => {
          try {
            transfer?.cancel();
            await Promise.allSettled([reading, writing]);
            await iface.releaseAsync();
          } finally {
            device.close();
          }
        };
        release().then(
          () => done(error),
          (failure) => done(error ?? failure),
        );
      },
    });
    return stream;
  } catch (error) {
    if (device.interfaces) device.close();
    throw error;
  }
}
