# @novastar/serial

<!-- cspell:words FTDI usbserial -->

Connect to NovaStar controllers through serial ports and USB-to-serial bridges
on Windows, macOS and Linux. For a controller that NovaLCT lists as `USB@…`,
use [@novastar/usb](https://www.npmjs.com/package/@novastar/usb).

```sh
npm install @novastar/serial
```

## Find controllers

`listSerialPorts()` lists OS ports without opening them. The existing
`findSendingCards(extraIds?)` also stays passive and filters that list by
saved VID/PID pairs plus any extra pairs passed to the call. The initial
saved pair is `10c4:ea60`. Use `addKnownDevice(0x0483, 0x00ab)` to save a
pair and `removeKnownDevice('0483', '00AB')` to remove it. Numeric IDs and
hex strings match regardless of case and leading zeros, including older
saved pairs. A bridge ID alone cannot confirm a controller.

`discoverSerialDevices()` actively checks every serial port, including FTDI,
Silicon Labs and ports without USB metadata. It returns the original port
information plus a numeric `model` for each valid response. New model codes
are accepted without a lookup table.

**Check which ports are safe to probe.** Opening a serial port can change
control lines. The scan sends a binary read request on each selected port.
Use `filter` on hosts with unrelated equipment.

```ts
import { discoverSerialDevices, listSerialPorts, serial } from '@novastar/serial';

console.log(await listSerialPorts());
const selected = new Set(['COM4', '/dev/cu.usbserial-01']);
const devices = await discoverSerialDevices({
  filter: ({ path }) => selected.has(path),
  timeout: 1000,
  onError: ({ path }, error) => console.warn(path, error),
});
for (const { path, model } of devices) {
  console.log(path, model.toString(16));
  const session = await serial.open({ path, baudRate: 115200 });
  try {
    console.log(session.isConnected);
  } finally {
    serial.close(path);
  }
}
```

Omit `filter` to scan all ports on a dedicated host. The default timeout is
1000 ms each for opening and waiting for the reply. A late open is closed
without sending data. The scan skips ports already open or opening in
this binding and requests an exclusive OS lock for each other port. On
macOS and Linux, drivers can change port settings before checking the
lock. Exclude ports in use by other applications with `filter`.

Concurrent `serial.open()` calls for the same path share the first call's
settings and session. Closing the session affects every caller. Use
`serial.close(path)` to cancel an open in progress or `serial.release()` to
cancel all opens and close all sessions. Pending callers receive a rejection.
If the OS opens a cancelled port later, the binding closes the handle.

## Protocol

NovaLCT 5.9.4, `Nova.LCT.Message.Server.ControllerProcessor.dll`,
`ControllerProcessor.UpdateEquipmentTable`, `AddEquipmentTable` and
`ReadEquipmentType` establish the port list, 115200 8N1 settings and the
sender type request. Discovery reads sender 0 once per path. It checks the
reply checksum, sequence, sender, operation, register, acknowledgement and
type length. It never sorts senders or writes controller registers.
