/* eslint-disable no-await-in-loop */
import { decodeUIntLE, ErrorType, Request, TimeoutError } from '@novastar/codec';
import { HDEnableModeEnum } from '@novastar/native/HDEnableMode';
import { NSCardTypeEnum } from '@novastar/native/NSCardType';
import SystemAddress from '@novastar/native/SystemAddress';
import { VedioSelectModeEnum } from '@novastar/native/VedioSelectMode';

import { GetPortNumber } from './CustomTransform';
import { DeviceInfo } from './DeviceInfo';
import GetDeviceTypeLanguage from './GetDeviceTypeLanguage';
import { SessionAPI } from './Session';

// ControllerProcessor.ReadMaxPackageSize and ReadEquipmentType address these sender registers directly.
const maxPackageSizeFlagAddress = 6;
const maxPackageSizeAddress = 7;
const senderNameAddress = 0x1400_0000;
const senderInfoMarker = 0xa8;

/**
 * Read the negotiated payload limit for this sender. NovaLCT falls back to 256 bytes.
 * @see Nova.LCT.Message.Server.ControllerProcessor.ReadMaxPackageSize
 */
async function readMaxPackageSize(session: SessionAPI, index: number): Promise<number> {
  const req = new Request(1);
  req.address = maxPackageSizeFlagAddress;
  req.destination = index;
  const res = await session.connection.trySend(req);
  if (
    res?.ack === ErrorType.Succeeded &&
    res.data.length === 1 &&
    res.data[0] === senderInfoMarker
  ) {
    const req1 = new Request(2);
    req1.address = maxPackageSizeAddress;
    req1.destination = index;
    const res1 = await session.connection.trySend(req1);
    if (res1?.ack === ErrorType.Succeeded && res1.data.length === 2)
      return decodeUIntLE(res1) || 256;
  }
  return 256;
}

async function readOptional<T>(read: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await read();
  } catch (e) {
    if (e instanceof TimeoutError) return fallback;
    throw e;
  }
}

async function readDeviceInfo(session: SessionAPI, index: number): Promise<DeviceInfo | null> {
  try {
    const model = await session.tryReadControllerModelId(index);
    if (!model || model.ack !== ErrorType.Succeeded) return null;
    const deviceInfo: DeviceInfo = {
      model: decodeUIntLE(model),
      mac: [...(await readOptional(() => session.ReadControllerSnHigh(index), Buffer.alloc(0)))]
        .map((byte) => byte.toString(16).padStart(2, '0'))
        .join(':'),
      maxPackageSize: await readMaxPackageSize(session, index),
      companyId: await readOptional(() => session.ReadCompanyID(index), 0),
      audioControl: await readOptional(() => session.ReadAudioControl(index), 0),
      dviSelect: await readOptional(() => session.ReadDviSelect(index), 0),
      hdEnable:
        (await readOptional(() => session.ReadHDEnable(index), HDEnableModeEnum.Bit8)) ||
        HDEnableModeEnum.Bit8,
      videoSelect:
        (await readOptional(() => session.ReadDviMode(index), 0)) === 90
          ? VedioSelectModeEnum.Manual
          : VedioSelectModeEnum.Auto,
      fieldRate: 60,
      portCount: 2,
    };

    // ControllerProcessor.ReadEquipmentType reads this sender's 88-byte UTF-8 name record.
    if (deviceInfo.model !== NSCardTypeEnum.FunctionCard) {
      const req = new Request(88);
      req.address = senderNameAddress;
      req.destination = index;
      const res = await session.connection.trySend(req);
      if (
        res?.ack === ErrorType.Succeeded &&
        res.data.length === 88 &&
        res.data[0] === senderInfoMarker
      ) {
        const len = res.data[17];
        deviceInfo.name = res.data.slice(18, 18 + len).toString();
      }
    }
    if (!deviceInfo.name) deviceInfo.name = GetDeviceTypeLanguage(deviceInfo.model);
    deviceInfo.portCount = GetPortNumber(deviceInfo.model);
    return deviceInfo;
  } catch (e) {
    if (!(e instanceof TimeoutError)) throw e;
    return null;
  }
}

/**
 * Nova.LCT.Message.Server.ControllerProcessor
 * ControllerProcessor::FindEquipment
 * @param session
 */
export default async function enumerateDevices(
  session: SessionAPI,
  setSortOrder = true,
): Promise<DeviceInfo[]> {
  const devices: DeviceInfo[] = [];
  session.pushTimeout(1500);
  try {
    if (setSortOrder) await session.SetSortOrder(SystemAddress.SENDER_BROADCAST_ADDRESS, true, 0);
    for (let i = 0; ; i += 1) {
      const info = await readDeviceInfo(session, i);
      if (!info) break;
      devices.push(info);
    }
  } finally {
    session.popTimeout();
  }
  return devices;
}
