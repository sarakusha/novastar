# @novastar/usb

Connect to NovaStar controllers over native USB. The adapter accepts the
same [@novastar/codec](https://www.npmjs.com/package/@novastar/codec)
requests as the serial and network transports. For a virtual COM port,
use [@novastar/serial](https://www.npmjs.com/package/@novastar/serial).

```sh
npm install @novastar/usb
```

On the MCTRL660 Pro, select **Communication Mode → USB Preferred**.
On Linux, check [USB permissions](#linux-usb-access) if the controller
doesn't show up.

## Find controllers

```ts
import { discoverUsbDevices } from '@novastar/usb';

const devices = await discoverUsbDevices({
  timeout: 1000,
  onError: ({ path }, error) => console.warn(path, error),
});
for (const { path, model } of devices) console.log(path, model.toString(16));
```

`findUsbDevices()` lists USB paths from the device descriptors without
opening the devices. Use `discoverUsbDevices()` to check which controllers
respond and get their model codes.

Discovery reads the model of sender 0 on each path. It accepts unknown
model codes and releases each interface before returning. It never writes
registers or changes the order of senders.

- `filter` selects which paths to open.
- `timeout` sets the reply timeout in milliseconds (default 1000).
- `onError` reports busy devices, timeouts and other errors. A failure on
  one path doesn't stop the scan.

## Low-level commands with `@novastar/native`

Install [@novastar/native](https://www.npmjs.com/package/@novastar/native)
and import individual commands to register them on the session. Pass a path
from `findUsbDevices()` to this function to read the model of sender 0.

```ts
import '@novastar/native/api/ReadDeviceType';
import { usb } from '@novastar/usb';

export async function readDeviceType(path: string) {
  const session = await usb.open(path, { readOnly: true });
  try {
    return await session.ReadDeviceType(0);
  } finally {
    await usb.close(path);
  }
}
```

## Screen diagnostics with `@novastar/screen`

<!-- cspell:words Configurator -->

Importing [@novastar/screen](https://www.npmjs.com/package/@novastar/screen)
registers common commands on the session. `ReadControllerModelId(0)` reads
the same model code without a separate import from `@novastar/native`.

Use `ScreenConfigurator` to query receiving cards over the same session.

```ts
import { ScreenConfigurator } from '@novastar/screen';
import { findUsbDevices, usb } from '@novastar/usb';

const devices = findUsbDevices();
if (devices.length !== 1) throw new Error('Select one controller by USB path');
const [{ path }] = devices;
const session = await usb.open(path, { readOnly: true });

try {
  const model = await session.ReadControllerModelId(0);
  console.log(path, model.toString(16)); // 1107 on the MCTRL660 Pro

  const controller = new ScreenConfigurator(session);
  const { status } = await controller.diagnoseReceivingCard({
    sender: 0,
    port: 0,
    receivingCard: 0,
  });
  if (status.outcome === 'ok') console.log(status.value.tempInfoInScanCard);
} finally {
  await usb.close(path);
}
```

All three indices start at zero. This reads the first card on the first
Ethernet port of sender 0. A card can appear in the stored screen layout
even when it is offline. Check `status.outcome` to see whether it replied.

## Session lifetime

- `usb.open(path)` allows writes by default. For diagnostics, pass
  `{ readOnly: true }` to reject register writes before transmission,
  including commands that automatically reorder senders.
- Opening the same path again reuses the session. Close it before
  switching between read-only and read/write access.
- `session.close()` starts shutdown. Use `await usb.close(path)` to wait
  for pending transfers and release the interface before reopening it.
  `await usb.release()` closes all sessions.
- `watchUsbDevices(callback)` reports USB connections and disconnections.
  Call `findUsbDevices()` again after reconnecting and open the new session
  explicitly. The path can change if the host uses the device address
  instead of the physical port number. Call the function returned by
  `watchUsbDevices` to stop listening.

If you can't open the interface, check USB permissions and whether another
application is using the controller. The adapter never resets the device
or detaches a kernel driver.

## Linux USB access

<!-- cspell:words lsusb udevadm plugdev dialout usermod DEVTYPE -->

The app needs read and write access to the USB device, even for diagnostics.
Check the permissions under the account that runs the app.

```sh
lsusb -d 0483:5720
id -nG
# Example for Bus 002 Device 007. Use the numbers from lsusb.
ls -l /dev/bus/usb/002/007
udevadm info -q property -n /dev/bus/usb/002/007
```

If the device belongs to `plugdev` and your account needs access, run
`sudo usermod -aG plugdev "$USER"` and log in again. For a service, add
its account and restart the service. The `dialout` group is for serial ports.

`lsusb` may list the MCTRL660 Pro as a mass storage device. For this
controller, `udevadm info -q property` reports the following values.

```text
ID_MODEL=MCTRL660Pro
ID_MODEL_ID=5720
ID_VENDOR=NovaStar
ID_VENDOR_ID=0483
ID_USB_INTERFACES=:ff0650:
```

`ff0650` combines the interface class (`ff`), subclass (`06`) and protocol
(`50`) in hexadecimal. Colons separate the entries in `ID_USB_INTERFACES`.
The `*` wildcards in `*:ff0650:*` allow other entries on either side.

Check the `ATTR` values with `udevadm info -a -n /dev/bus/usb/002/007`.
To grant `plugdev` access to the MCTRL660 Pro, put this rule in
`/etc/udev/rules.d/99-novastar.rules`.

```udev
SUBSYSTEM=="usb", ENV{DEVTYPE}=="usb_device", \
  ATTR{idVendor}=="0483", ATTR{idProduct}=="5720", \
  ATTR{manufacturer}=="NovaStar", ENV{ID_USB_INTERFACES}=="*:ff0650:*", \
  GROUP="plugdev", MODE="0660"
```

On a dedicated test machine, you can use this rule instead. It gives
everyone in `plugdev` access to **all USB devices**.

```udev
SUBSYSTEM=="usb", MODE="0660", GROUP="plugdev"
```

Run `sudo udevadm control --reload`, reconnect the USB cable and try
[discovery](#find-controllers) again without `sudo`.

## USB protocol

The adapter looks for USB ID `0483:5720` and a vendor-specific interface
with bulk IN and OUT endpoints. It prefers `FF/06/50` (class, subclass,
protocol) and falls back to endpoints `0x01` (OUT) and `0x81` (IN) on a
vendor-specific interface. It skips mass storage interfaces even if they
share the same USB ID.

The transport uses NovaLCT 5.9.4 `UDiskMode` framing. A 31-byte `USBC` command
precedes each codec request. The MCTRL660 Pro replies directly with an
`AA 55` frame. The adapter doesn't support raw `ComMode` or the legacy
two-command status exchange.

## Compatibility

Tested with the MCTRL660 Pro on macOS, Windows 10 (`libusb-win32`) and
Ubuntu 24.04.
