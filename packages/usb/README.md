# @novastar/usb

Connect to a NovaStar controller that exposes a native USB bulk interface.
The session uses [@novastar/codec](https://www.npmjs.com/package/@novastar/codec) and accepts the same
requests as the serial and network transports. For a virtual COM port such as
the MCTRL300 USB bridge, use [@novastar/serial](https://www.npmjs.com/package/@novastar/serial).

On Linux, check [USB access](#linux-usb-access) before connecting.

## Find controllers

```sh
npm install @novastar/usb
```

```ts
import { discoverUsbDevices } from '@novastar/usb';

const devices = await discoverUsbDevices({
  timeout: 1000,
  onError: ({ path }, error) => console.warn(path, error),
});
for (const { path, model } of devices) console.log(path, model.toString(16));
```

`discoverUsbDevices()` reads the model of sender 0 on each available path.
It accepts new model codes, skips busy or unresponsive devices and releases
its temporary interfaces before returning. The reply timeout defaults to
1000 ms. Pass a `filter` callback to select locations before opening them.
Discovery never writes registers or changes the order of senders.

## Read the controller type

For direct use of the native API, install `@novastar/native` too.
The side-effect import registers `ReadDeviceType` on the shared codec session.

```ts
import '@novastar/native/api/ReadDeviceType';
import { findUsbDevices, usb } from '@novastar/usb';

const devices = findUsbDevices();
if (devices.length !== 1) throw new Error('Select one controller by USB path');
const [{ path }] = devices;
const session = await usb.open(path, { readOnly: true });
try {
  const model = await session.ReadDeviceType(0);
  console.log(path, model.toString(16)); // 1107 on the MCTRL660 Pro
} finally {
  await usb.close(path);
}
```

With `@novastar/screen` installed, use the same session to read one receiving
card, for example on the first Ethernet port of sender 0. Indices start at zero.

```ts
import { diagnoseReceivingCard } from '@novastar/screen';

const { status } = await diagnoseReceivingCard(session, {
  sender: 0, port: 0, receivingCard: 0,
});
if (status.outcome === 'ok') console.log(status.value.tempInfoInScanCard);
```

Run the receiver query inside the `try` block above. A stored screen layout
alone does not establish that a receiver is online.

## Session lifetime

- `findUsbDevices()` checks the active USB descriptors without opening a device.
  Paths identify USB locations. On hosts without port numbers the path uses
  the bus and device address, which can change after reconnection.
- `watchUsbDevices(callback)` returns a function that stops notifications.
  Enumerate again in the callback and open the selected controller explicitly.
- `usb.open(path)` allows normal codec requests, including writes. Opening the
  same path twice with the same access mode reuses the session. Pass
  `{ readOnly: true }` for diagnostics. This rejects register writes, including
  automatic sorting commands sent by some screen discovery methods.
- `session.close()` initiates shutdown. Await `usb.close(path)` to wait for
  outstanding transfers and release the interface, or `usb.release()` for all
  sessions. The binding never resets a device or detaches a kernel driver.
- On access errors, check that the host allows libusb access to the interface
  and that another application has not claimed it. See [node-usb](https://github.com/node-usb/node-usb).

## Linux USB access

<!-- cspell:words libudev libstdc usbutils lsusb udevadm plugdev dialout usermod DEVTYPE -->

### Packages on Ubuntu and Debian

| Purpose | Packages |
| --- | --- |
| Run the prebuilt `usb` 2.19.2 module on Ubuntu x64 | `libudev1`, `libstdc++6` |
| Inspect USB devices with `lsusb` (optional) | `usbutils` |
| [Build from source](https://github.com/node-usb/node-usb#linux) if no prebuilt module is available | `build-essential`, `python3`, `libudev-dev` |

### Device permissions

Even a read-only session sends USB requests. The account running the app
needs read and write access to the device. Run these checks as that account.

```sh
lsusb -d 0483:5720
id -nG
# Example for Bus 002 Device 007. Use the numbers from lsusb.
ls -l /dev/bus/usb/002/007
udevadm info -q property -n /dev/bus/usb/002/007
```

On the test host, `lsusb` printed “STMicroelectronics Mass Storage Device”,
but `udevadm` reported `ID_VENDOR=NovaStar`, `ID_MODEL=MCTRL660Pro` and
`ID_USB_INTERFACES=:ff0650:`. The USB IDs alone do not identify a controller.

If discovery works, no changes are needed. Otherwise check the permissions
of the device node. The `dialout` group typically applies to serial ports.

**Group membership.** For a node owned by `root:plugdev` with mode `0660`,
the app account can use the device through `plugdev`. Check what else this
group grants access to before adding the account. For the current login,
run `sudo usermod -aG plugdev "$USER"` and log out and back in. For a service,
add its account instead and restart the service.

**Device rule.** If the device lacks a suitable group or mode, add a
[udev rule](https://man7.org/linux/man-pages/man7/udev.7.html) in
`/etc/udev/rules.d/99-novastar.rules`. This example matches the manufacturer
and interface observed on the MCTRL660 Pro. Use an existing group that
includes the app account.

```udev
SUBSYSTEM=="usb", ENV{DEVTYPE}=="usb_device", \
  ATTR{idVendor}=="0483", ATTR{idProduct}=="5720", \
  ATTR{manufacturer}=="NovaStar", ENV{ID_USB_INTERFACES}=="*:ff0650:*", \
  GROUP="plugdev", MODE="0660"
```

Run `sudo udevadm control --reload` and reconnect the USB cable. Check the
new device number and permissions, then repeat [discovery](#find-controllers)
without `sudo`.

## Compatibility

Tested with an MCTRL660 Pro in USB Preferred mode and one receiving card.
On macOS, Windows 10 x64 and Ubuntu 24.04 x64, the adapter identified the
controller (`0x1107`), read the stored screen layout and receiver telemetry,
and reopened the USB interface. On Windows and Ubuntu, the receiver's mode
register confirmed white, RGB and line patterns. Each test restored the
original mode, including when cancelled early.

- On macOS, the brightness test changed the card's brightness, read it back,
  then restored and verified the original value.
- On Windows 10 x64 (build 19045), Node.js 26.14.0 and `usb` 2.19.2 worked
  with the existing libusb-win32 1.2.6.0 driver (`libusb0`). The adapter
  completed ten open/read/close cycles. The NovaLCT USB library then opened
  the device, read the model and released it. The adapter completed another
  ten cycles.
- On Ubuntu 24.04.4 LTS x64, Node.js 24.13.0 and `usb` 2.19.2 ran without
  `sudo` using an existing `plugdev` rule. Unplugging the cable closed the
  open session. `watchUsbDevices` reported both removal and attachment.
  After reconnection, the test enumerated devices again, opened a new
  session in the same process and read the model and receiver status.

Other controllers, including the VX400s-N, still need hardware verification.

NovaLCT 5.9.4, `Nova.LCT.Message.Server.ControllerProcessor.dll`,
`UsbDeviceEnumerator.GetAllDevice` selects `0483:5720` across models.
`ControllerProcessor.ReadEquipmentType` checks the sender response.
In `Nova.IO.Communication.UsbController.dll`, `UsbController.FindOurIntfNum`
and `Open` prefer interface `FF/06/50` and fall back to endpoints `01/81`.
The adapter requires an active vendor interface with bulk IN and OUT even
for this fallback. It never claims mass storage interfaces sharing these IDs.

`UsbController.Write` and
`UsbCmdMaker.MakeWritePackCmd(int, ref byte[])` describe the UDiskMode framing.
Each request has a 31-byte `USBC` command followed by the codec frame. The
MCTRL660 Pro answers directly with `AA 55`. The legacy two-command status
exchange and raw ComMode are outside this adapter's scope.
