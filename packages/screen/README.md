# @novastar/screen

<!-- cspell:ignore OSCFG Oscfg Mannual readback Cofig Configurator RCCB SoftWareSpaceAnalyser GetScanBordInfo ScanBoradParamAccessor Scaner -->

Configure NovaStar LED screens from Node.js, check receiving cards and run
cabinet tests. You can read and edit NovaLCT files offline.

[API documentation](https://sarakusha.github.io/novastar/modules/_novastar_screen.html) ·
[ScreenConfigurator methods](https://sarakusha.github.io/novastar/classes/_novastar_screen.ScreenConfigurator.default.html)

## Contents

- [Installation](#installation)
- [Usage](#usage) · [Ethernet](#ethernet) · [USB](#usb) · [Serial ports](#serial-ports)
- [NovaLCT configuration files](#novalct-configuration-files)
  - [Read one receiving card and save its RCFGX](#read-one-receiving-card-and-save-its-rcfgx)
  - [Apply an RCFGX to one receiving card](#apply-an-rcfgx-to-one-receiving-card)
  - [Read, apply and save an entire screen layout](#read-apply-and-save-an-entire-screen-layout)
  - [Full configuration backups](#full-configuration-backups)
  - [NCP cabinet packages](#ncp-cabinet-packages)
- [Show cabinet numbers during installation](#show-cabinet-numbers-during-installation)
- [ScreenConfigurator API](#screenconfigurator-reference) · [Diagnostics and cabinet tests](#diagnostics-and-cabinet-tests)
- [Screen diagnostics](./DIAGNOSTICS.md) · [Calibration](./CALIBRATION.md) · [RCFGX verification](./VERIFY-RCFGX.md) · [RCFGX editing](./EDIT-RCFGX.md) · [OSCFG](./OSCFG.md)
- [NovaLCT implementation notes](#novalct-implementation-notes)

## Installation

```sh
npm install @novastar/screen
```

With Yarn, use `yarn add @novastar/screen`. To connect to a controller, also
install the adapter for your connection type.

Use one copy of `@novastar/codec` across the adapter, `@novastar/native` and
`@novastar/screen`. Native methods are registered on that copy's `Session`
prototype. If `ScreenConfigurator` reports a different codec or missing native
methods, update the packages together and deduplicate the codec in your lockfile.

## Usage

Pass an open session to `ScreenConfigurator`. The examples below use zero-based
indices for senders, Ethernet ports, receiving cards and screens.

### Ethernet

Use [@novastar/net](https://www.npmjs.com/package/@novastar/net) to connect by
IP address. If you don't know the address, `await findNetDevices()` lists
controllers on the local network.

```ts
import { net } from '@novastar/net';
import { ScreenConfigurator } from '@novastar/screen';

const address = '192.168.1.40';
const session = net.open(address);
try {
  const controller = new ScreenConfigurator(session);
  await controller.readTopology();
  console.log('DVI signal', await controller.ReadHasDVISignalIn());

  const report = await controller.diagnoseScreen({ summary: true });
  for (const port of report.summary?.ports ?? []) {
    console.log(port.sender, port.port, port.respondingCards, port.expectedCards);
  }
} finally {
  net.close(address);
}
```

`readTopology()` reads the stored layout without changing sender addresses.
`reload()` starts by broadcasting `SetSortOrder`, which can renumber senders.
If a sender times out or rejects the Quick Config query, `reload()` skips
that sender's Quick Config layout. A successful reply with an invalid length
causes `reload()` to reject and clear the local discovery results.

A cabinet in the layout may be offline. `diagnoseScreen()` checks which cards
respond. Use `diagnoseScreen({ model: true })` to identify responding cards.
See [Screen diagnostics](./DIAGNOSTICS.md) for Ethernet error counters,
cabinet coordinates and test patterns.

### USB

For a controller that NovaLCT lists as `USB@…`, use
[@novastar/usb](https://www.npmjs.com/package/@novastar/usb).
If you know a card's address, you can query it without reading the layout.

```ts
import { ScreenConfigurator } from '@novastar/screen';
import { findUsbDevices, usb } from '@novastar/usb';

const devices = findUsbDevices();
if (devices.length !== 1) throw new Error('Select one controller by USB path');
const [{ path }] = devices;
const session = await usb.open(path, { readOnly: true });
try {
  const controller = new ScreenConfigurator(session);
  const card = { sender: 0, port: 0, receivingCard: 0 };
  const { status } = await controller.diagnoseReceivingCard(card);
  console.log(status.outcome);
} finally {
  await usb.close(path);
}
```

`readOnly: true` blocks writes, including cabinet tests and `reload()`.
Close the session and reopen it without this option before changing settings.

### Serial ports

Use [@novastar/serial](https://www.npmjs.com/package/@novastar/serial) for a
COM port or a USB-to-serial bridge. Replace `COM4` with your port name.

```ts
import { ScreenConfigurator } from '@novastar/screen';
import { serial } from '@novastar/serial';

const path = 'COM4';
const session = await serial.open({ path, baudRate: 115200 });
try {
  const controller = new ScreenConfigurator(session);
  await controller.readTopology();
  for await (const brightness of controller.ReadBrightness()) {
    console.log(brightness);
  }
} finally {
  serial.close(path);
}
```

`findSendingCards()` lists ports with known USB IDs without opening them.
`discoverSerialDevices()` probes ports at 115200 baud. Use its `filter` option
to exclude ports connected to other equipment.

### Session commands

Importing `@novastar/screen` registers common commands on the session. If you
only import TypeScript types, add a runtime import as well.

```ts
import '@novastar/screen';
import type { SessionAPI } from '@novastar/screen';

export async function readGamma(session: SessionAPI) {
  return session.ReadGamma(0, 0, 0);
}
```

In CommonJS, use `const { ScreenConfigurator } = require('@novastar/screen')`.

## NovaLCT configuration files

The functions in this table are synchronous. Use `load…` and `save…` with file
paths, or `decode…` and `encode…` with buffers.

| Format | Files | Buffers | Contents |
| --- | --- | --- | --- |
| `.scfg` | `loadSystemConfig`, `saveSystemConfig` | `decodeSystemConfig`, `encodeSystemConfig` | System settings, redundancy, receiving-card properties and the embedded screen layout. |
| `.scr` | `loadScreenConfig`, `saveScreenConfig` | `decodeScreenConfig`, `encodeScreenConfig` | DVI input, screen geometry, wiring, adjustments and optional sender modulation. |
| `.rcfgx` | `loadReceivingCardConfig`, `saveReceivingCardConfig` | `decodeReceivingCardConfig`, `encodeReceivingCardConfig` | Receiving-card properties in XML and an optional binary block of register writes (RCCB). |
| `.oscfg` | `loadOscfg`, `saveOscfg` | `decodeOscfg`, `encodeOscfg` | Screen layout, sender information and receiving-card files mapped to physical addresses. |

To preserve unknown XML elements in an SCFG file, edit the object returned by
`loadSystemConfig`. You can also create a file from a new `SystemParameterConfig`.

This example extracts the screen layout and receiving-card properties from an
SCFG file when those sections are present.

```ts
import {
  decodeScreenConfig,
  loadSystemConfig,
  ReceivingCardConfig,
  saveReceivingCardConfig,
  saveScreenConfig,
} from '@novastar/screen';

const system = loadSystemConfig('installation.scfg');
if (system.ScreenCfgInfo?.length) {
  const topology = decodeScreenConfig(Buffer.from(system.ScreenCfgInfo));
  saveScreenConfig('installation.scr', topology);
}
if (system.SacnBdProp) {
  const receiver = ReceivingCardConfig.fromProperty(system.SacnBdProp, 'cabinet');
  saveReceivingCardConfig('cabinet-xml.rcfgx', receiver);
}
```

`ReceivingCardConfig.fromProperty` creates an XML-only RCFGX. To send a
configuration to a card, you need an RCFGX with an RCCB. Saving an unchanged
archive preserves its original bytes. The older `loadScanBoardConfig(path)`
returns `[property, records]`, with an empty list for XML-only files.

### Read one receiving card and save its RCFGX

The following examples assume an open `session`. This one reads the third
card on the second port of the first sender. It sends only read requests and
doesn't need a screen layout.

```ts
import { saveReceivingCardConfig, ScreenConfigurator } from '@novastar/screen';

const controller = new ScreenConfigurator(session);
const card = { sender: 0, port: 1, receivingCard: 2 };
const snapshot = await controller.readReceivingCardConfig(card);
saveReceivingCardConfig('cabinet.rcfgx', snapshot);
console.log(snapshot.observed.Width, snapshot.observed.StandardLedModuleProp.DriverChipType);
```

The saved file includes an RCCB. You can also inspect the snapshot directly.

- `snapshot.registers` holds the raw replies, including gamma, point tables
  and driver RAM where supported.
- `snapshot.observed` contains only fields decoded from the card.
  `snapshot.property` also includes defaults from the XML model.
- `snapshot.echoedRegisters` lists optional registers whose replies repeated
  data from a previous read. The raw bytes remain available for inspection.
  RCFGX and OSCFG exports omit these records, so applying the backup leaves
  the corresponding tables on the destination card unchanged.

The reader decodes chip-specific XML fields for ICN2053 and ICN2050.
For ICN2053 this includes `RealBrightnessOf2053`. For other recognized drivers, the BIN retains
register data that may be unavailable in the XML editor. Some NovaLCT plug-ins
adjust the timing values shown in the editor.

On ICN2053 with 256-byte transfers, the reader checks the `LowGrayCode` and
`NewOE` tables after reading two different pages of topology or point data.
It flags a reply only if it repeats the preceding page in both checks.

For irregular cabinets, the reader captures the active point table. It skips
the command that latches cabinet labels, so the file omits label data such as
weight and voltage.

NCP-only cards don't support RCFGX export. Export also fails if the XML model
can't represent the driver or if a missing register requires NovaLCT to rebuild
the BIN. On RCFGX cards, `readReceivingCardRegisters(session, card)` returns
the raw tables and a list of `missingRegisters`.

### Apply an RCFGX to one receiving card

Use a file with a compiled RCCB. The example applies it to one card and reads
back the active settings for comparison.

```ts
import { loadReceivingCardConfig, ScreenConfigurator } from '@novastar/screen';

const controller = new ScreenConfigurator(session);
const card = { sender: 0, port: 1, receivingCard: 2 };
const config = loadReceivingCardConfig('cabinet.rcfgx');

await controller.applyReceivingCardConfig(card, config);
const report = await controller.verifyReceivingCardConfig(card, config);
console.log(report.status, report.skipped);
```

A missing BIN, an unsupported edit or a wildcard address stops the operation
before the first write. To inspect the register writes in advance, call
`getReceivingCardParameters(config)`. See [RCFGX verification](./VERIFY-RCFGX.md)
for the difference between `mismatch` and `incomplete`.

As in NovaLCT, the transfer starts with `SetRcfgxKillMode` and a 100 ms delay.
The library then writes each record in order and waits for its specified delay.
If the file omits the thermal compensation switch, the library sends the command
to close it. Each write requires an acknowledgement. On failure, earlier writes
may remain active.

`applyReceivingCardConfig` adds no flash-save command. Once you have checked
the display, `await controller.persistReceivingCardConfig(card)` saves the
card's **current** settings to SPI flash.

For ICN2053 files with matching XML and RCCB data, you can edit six brightness
fields directly. For other edits, pass `{ discardBinary: true }` to
`saveReceivingCardConfig` to create an XML-only file for NovaLCT.
See [Editing and compiling an RCFGX](./EDIT-RCFGX.md).

### Read, apply and save an entire screen layout

Back up the stored layout before changing the display. An SCR file covers the
screen geometry and wiring. It can't recover unsaved register changes or the
receiving cards' individual settings.

```ts
import { loadScreenConfig, saveScreenConfig, ScreenConfigurator } from '@novastar/screen';

const controller = new ScreenConfigurator(session);
const original = await controller.readTopology();
saveScreenConfig('original.scr', original);

const layout = loadScreenConfig('installation.scr');
await controller.applyTopology(layout);
```

Check the display. To keep the new cabinet layout, save it on the senders.

```ts
await controller.persistTopology(layout);
```

To revert, call `await controller.applyTopology(original)`. If you already saved
the new layout on the senders, check the restored image and call
`await controller.persistTopology(original)`. On a new connection, run
`await controller.readTopology()` first and load `original.scr` with `loadScreenConfig`.

`readTopology()` supports DSCI, NSSD, CABS and some quick
configurations. For NSSD and CABS, cabinets are grouped by screen UUID across
senders. The default graphics input size is 1440 × 900. On NSSD controllers,
the reader also checks virtual mode and skips the subpixel registers when the
map is disabled. The read fails if a required section can't be decoded.

`applyTopology(layout)` uses the senders discovered by
`readTopology()` or `reload()`. It checks geometry, connections and routing
before writing. Distributor routing and unsupported controller modes fail
this check. Each DVI, port, cabinet and recalculation command requires an
acknowledgement. After the last one, `controller.screens` reflects the new layout.

For senders with multiple video inputs, the library calculates geometry per
input. On stereo senders, the video source determines whether the right eye
is offset horizontally or vertically.

`persistTopology(layout)` stores cabinet descriptions on the
referenced senders and preserves unrelated NSSD sections. Input geometry and
receiving-card flash are separate. If either write operation fails, the
screen may be only partially updated.

### Full configuration backups

Use OSCFG to back up both the layout and the receiving cards. Check
`readErrors` before relying on the backup. A card that didn't respond has
no configuration in the archive.

```ts
import { saveOscfg, ScreenConfigurator } from '@novastar/screen';

const controller = new ScreenConfigurator(session);
const backup = await controller.exportOscfg();
for (const { target, cause } of backup.readErrors) console.warn(target, cause);
saveOscfg('installation.oscfg', backup);
```

Before restoring, call `await controller.preflightOscfgRestore(backup, selection)`
to check the targets without writing. The [OSCFG guide](./OSCFG.md) shows
how to choose sections and save settings with `controller.restoreOscfg`.

### NCP cabinet packages

Use `loadNcpConfigInfo` for package metadata and `loadNcpConfig` to read
the cabinets, their original RCCB binaries and their register writes.

```ts
import { getNcpDataGroupMapping, loadNcpConfig, loadNcpConfigInfo } from '@novastar/screen';

const file = 'cabinet.ncp';
console.log(loadNcpConfigInfo(file));
const { cabinets } = await loadNcpConfig(file);
const cabinet = cabinets[0];
console.log(cabinet.firmware?.info);
console.log(getNcpDataGroupMapping(cabinet));
```

`getNcpDataGroupMapping` shows which physical DATA ranges feed each logical
group. For a cabinet with two consecutive blocks of equal size, `[1, 0]`
swaps them. The order must include every block exactly once.

```ts
import { reorderNcpDataGroupBlocks, saveNcpDataGroupOrder } from '@novastar/screen';

const order = [1, 0];
const reordered = reorderNcpDataGroupBlocks(cabinet, order);
await saveNcpDataGroupOrder(file, 'cabinet-reordered.ncp', 0, order);
```

`reorderNcpDataGroupBlocks` returns a copy with updated coordinate columns
in the irregular-cabinet point table (`0x04000000`). The original
`cabinet.binary` stays intact. `saveNcpDataGroupOrder` writes a separate
encrypted file with the updated RCCB and CRC, preserving the other package files.

To send the new mapping to one receiving card, use its physical address.

```ts
import { sendNcpCabinetConfig } from '@novastar/screen';

const card = { sender: 0, port: 0, receivingCard: 0 };
await sendNcpCabinetConfig(session, reordered, card);
```

Set `allReceivingCards: true` in the fourth argument only when you intend to
**broadcast to every receiving card**. This is NovaLCT's **All Rv Cards**
option. The sender still checks readiness at the specified address.
Pass `readinessTargets` to check several addresses. This list doesn't limit
the broadcast. The function captures the write address, broadcast setting,
readiness addresses and progress callback before the first write. Changes to
these inputs during a transfer apply only to subsequent calls.

Use 512-byte request chunks to match NovaLCT. The sender follows the delays
and readiness checks in the RCCB. `onProgress` reports parameter and byte
counts after each chunk.

`decodeNcpConfig` checks the firmware's receiving-card model ID and file
list. `cabinet.firmware` contains the original ZIP and parsed metadata.
`sendNcpCabinetConfig` leaves firmware and multi-mode files untouched.

## Show cabinet numbers during installation

In NovaLCT, choose **Screen Configuration → Screen Connection → Mapping**.
Each cabinet that supports mapping shows its Ethernet port and its position
in the chain. Labels start at one. For example, `P:05 #001` means the first
cabinet on the fifth port. Some controllers also show the sender number.

`setMapping` applies to every sender, port and receiving card on the connection.
The example displays the labels for ten seconds and then turns them off.

```ts
import { setTimeout as delay } from 'node:timers/promises';
import { ScreenConfigurator } from '@novastar/screen';

const controller = new ScreenConfigurator(session);
try {
  await controller.setMapping(true);
  await delay(10_000);
} finally {
  await controller.setMapping(false);
}
```

You can also call `setMapping(session, enabled)` without loading the topology.
One reply is enough for the command to succeed. Check the screen to see
which cabinets show their labels. A negative acknowledgement or a timeout
(1000 ms) rejects the call. Mapping leaves the wiring and flash settings unchanged.

[NovaLCT manual, Screen Connection](https://oss.novastar.tech/uploads/2025/09/NovaLCT-LED-Configuration-Tool-for-Synchronous-Control-System-User-Manual-V5.8.0.pdf#page=31) ·
[MCTRL R5, figure 7-10](https://oss.novastar.tech/uploads/2019/09/MCTRL-R5-LED-Display-Controller-User-Manual-V1.0.2.pdf#page=22) ·
[VX Pro, figure 5-3](https://oss.novastar.tech/uploads/2025/09/VX-Pro-Series-All-in-One-Controller-User-Manual-V1.1.1.pdf#page=18)

## ScreenConfigurator reference

`new ScreenConfigurator(sessionOrConnection)` accepts a `SessionAPI` or a codec
`Connection`. The `session` property exposes the active session. Sender, port,
screen and card indices are zero-based.

### Topology and state

| Method or property | Behavior |
| --- | --- |
| `await reload()` | Broadcasts `SetSortOrder`, then reads the layout, redundancy and modulation settings. |
| `devices`, `screens` | Read-only lists of discovered senders and configured screen layouts. A device entry includes its model, port count and maximum packet size. |
| `reduList`, `modulations` | Read-only lists of sender redundancy mappings and modulation settings loaded by `reload()`. Stored REDU sender and port numbers start at one. |
| `reset()` | Synchronously clears all four local lists. The connection stays open. |
| `await save()` | Writes the current screen topology to the software space of the senders it references. |
| `await readTopology()` | Reads the stored layout without changing sender order. Returns an independent `ScrConfig` for `saveScreenConfig`. |
| `await setMapping(enabled)` | Shows or hides cabinet port and chain-position labels across the open connection. [Mapping example](#show-cabinet-numbers-during-installation) |
| `await applyTopology(layout)` | Checks the layout against the discovered senders and updates active sender and receiving-card registers. |
| `await persistTopology(layout)` | Stores the cabinet descriptions on the referenced senders. |
| `GetScreenAllPort(screen, toRead = false)` | Returns `SenderIndex`, `PortIndex` and `ScanIndex` for each output port, plus backup addresses where configured. Pass `true` for individual cards. |

### Diagnostics and cabinet tests

| Method | Behavior |
| --- | --- |
| `getScreenCabinets(screenIndex = 0)` | Maps physical addresses to cabinet rows, columns and pixel coordinates in the loaded layout. [Cabinet coordinates](./DIAGNOSTICS.md#cabinet-addresses-and-coordinates) |
| `await readReceivingCardTestMode(target)` | Reads one card's current `TestModeEnum` value. |
| `await setReceivingCardTestMode(target, mode)` | Sets and verifies one card's mode. The mode stays active until changed. |
| `await identifyCabinet(target, options?)` | Highlights one card in red for 1000 ms by default. |
| `await runCabinetTest(targets, options?)` | Tests one card at a time, restoring its mode before moving to the next. |
| `await runCabinetGroupTest(targets, options?)` | Holds each pattern on all selected cards. The timer starts once the last card is set. |
| `await diagnoseScreen(options?)` | Checks senders and expected cards. Use `summary: true` for per-port counts. Set `bitErrors: true` and pass `previous` to compare counters. [Screen diagnostics](./DIAGNOSTICS.md) |
| `await diagnoseReceivingCard(target, { bitErrors: true })` | Reads one card's status and Ethernet counter without clearing it. |
| `await startBitErrorMeasurement(target)` | Clears and starts the counter on one addressed card. Waits for acknowledgement. [Ethernet bit errors](./DIAGNOSTICS.md#ethernet-bit-errors) |

Before loading a layout, `diagnoseScreen()` probes sender 0. To check specific
cards, pass their addresses in `receivingCards`. Reading Ethernet counters
leaves them running. Only `startBitErrorMeasurement` clears the selected
card's counter and starts a new measurement.

The temporary tests change the visible image and restore the previous mode
without saving to flash. To cancel a test, pass an `AbortSignal`. Even after
cancellation, wait for the test promise to settle before closing the session.
If the connection drops, check the card's mode after reconnecting. See [Cabinet tests](./DIAGNOSTICS.md#identify-and-test-cabinets).

### Receiving-card settings

| Configuration method | Result |
| --- | --- |
| `await readCalibrationSource(target)` | Reads the configured coefficient source for one card and returns `{ source, raw }`. Values are `receiving-card-flash`, `module-flash`, and `unknown`. Flash contents and the active correction mode are independent. [Native read](../native/generated/api/ReadCoefficientSource.ts) |
| `await inspectReceivingCardCalibration(target)` | Runs module-flash diagnostics on the card. Returns the configured source, hardware or coefficient verification level, and per-module results. [Calibration guide](./CALIBRATION.md) |
| `await persistReceivingCardCalibration(target)` | Saves the active normal coefficients from RAM to the selected card’s SPI flash. |
| `await restoreReceivingCardCalibration(target, options?)` | Rechecks the modules and loads their normal brightness/chroma coefficients into card RAM. Pass `{ persist: true }` to also save to the receiving card. [Module replacement example](./CALIBRATION.md) |
| `await readReceivingCardConfig(target)` | Captures one physical card's active registers as a saveable RCFGX. The result also exposes `observed` and `registers`. |
| `await verifyReceivingCardConfig(target, config)` | Compares the effective RCCB writes with active parameters on one card. Reports differences, failed reads and skipped ranges. [Verification guide](./VERIFY-RCFGX.md) |
| `await applyReceivingCardConfig(target, config)` | Compiles supported ICN2053 edits and sends the RCFGX records to one addressed card. Each write requires an acknowledgement. |
| `await persistReceivingCardConfig(target)` | Requests storage of the card's current parameters in SPI flash and waits for acknowledgement. |

These methods also work as standalone functions. Pass the session first,
as in `readReceivingCardConfig(session, target)` or
`applyReceivingCardConfig(session, target, config)`.

### Brightness, gamma and display mode

Screen reads default to screen `0`. Use `for await` to read the cards in order.
A card that times out or returns an error acknowledgement yields `null`.
`ReadFirst…` methods stop at the first successful result and resolve to `null`
when there is none. An empty screen list yields no readings. An unknown
screen index in a loaded topology raises a `TypeError`.

| Read all cards on a screen | Read the first available value | Write | Value |
| --- | --- | --- | --- |
| `ReadBrightness(screen?)` | `ReadFirstBrightness(screen?)` | `WriteBrightness(percent, screen = -1)` | Overall brightness in percent. Writes clamp to 0–100 and round up to a device step on the 0–255 scale. |
| `ReadRGBVBrightness(screen?)` | `ReadFirstRGBVBrightness(screen?)` | `WriteRGBVBrightness(value, screen = 0)` | Five independent byte values, 0–255 each, with keys `overall`, `red`, `green`, `blue` and `vRed`. |
| `ReadGamma(screen?)` | `ReadFirstGamma(screen?)` | `WriteGamma(gamma, screen = -1)` | Gamma exponent in steps of 0.1. Pass `2.2` for a device value of `22`. |
| `ReadDisplayMode(screen?)` | `ReadFirstDisplayMode(screen?)` | `WriteDisplayMode(mode, screen = -1)` | The receiving card's numeric `TestModeEnum` value from `@novastar/native/TestMode`. |
| `ReadChipType(screen?)` | `ReadFirstChipType(screen?)` | | Numeric driver chip type. |
| `ReadHWStatus(screen?)` | | | Decoded status object with receiving-card and monitoring-card readings, including temperature, voltage and fan speed. Check each reading's `IsValid` flag. |
| `ReadReceivingCardMCURemarks(screen?)`, `ReadReceivingCardFPGARemarks(screen?)` | | | MCU or FPGA program remarks as UTF-8 strings. |

A screen-specific write addresses all cards on each primary output port used by
that screen. If another screen shares a port, its cards receive the write too.
Use `screen = -1` to address all senders, ports and receiving cards.
`WriteBrightness`, `WriteDisplayMode` and `WriteGamma` use this scope when the
screen argument is omitted. `WriteRGBVBrightness` defaults to screen `0`.
`WriteBrightness` requests an acknowledgement even for a group address.
With `-1` this is one command for the entire controller. For a selected screen,
each port receives a command. Independent writes can overlap on TCP.
The method resolves to `null` after all replies succeed or when the screen has
no ports. Transport errors, timeouts and negative replies reject the promise
after all ports have been attempted, with an `AggregateError` for several
failures. A group reply does not verify each card. This follows NovaLCT 5.9.4,
`UC_MannualAdjust.SendBrightnessData` in `Nova.LCT.GigabitSystem.DisplayAdjustment.dll` and
[`TGProtocolParser.SetGlobalBrightness`](../native/dll/Nova.Equipment.Protocol.TGProtocol.dll).
Read the current brightness separately when you need to verify the result.

```ts
await controller.WriteBrightness(80, 0);
const actualPercent = await controller.ReadFirstBrightness(0);
```

The other three writers
resolve to `true` when every addressed port acknowledges success, `null` when
there are no targets or no replies, and `false` for a device error or a mixture
of replies and timeouts. A transport exception can reject the operation.

### Inputs and hardware commands

| Method | Address and result |
| --- | --- |
| `ReadHasDVISignalIn(device = 0)` | Queries one sender. Resolves to `true` for a detected DVI input, `false` for no signal or an error acknowledgement, and `null` on timeout or a malformed successful reply. |
| `ReadFuncCardLightSensor(sender = 0, port = 0, card = 0)` | Queries the ambient-light sensor on one function card. Returns the sensor's 15-bit reading scaled by two, or `null` for an invalid response or timeout. |
| `ReadAllFuncCardLightSensor()` | Async generator that queries function card `0` on every port of sender `0`. Uses four ports when device information is unavailable. |
| `ReadFirstFuncCardLightSensor()` | Resolves to the first successful reading from that scan, or `null`. |
| `SendRemoveDeadPixels()` | Issues the dead-pixel removal command to all senders, ports and receiving cards. Returns `true` on a successful acknowledgement, `false` on an error acknowledgement, or `null` on timeout. |
| `FactoryReset(sender = 0)` | Requests a factory reset on one sender. Rejects indices outside the integer range 0–254 before sending. Returns the numeric codec `ErrorType` acknowledgement (`0` for success), or `null` on timeout. |

## NovaLCT implementation notes

These references use the class and method names from NovaLCT 5.9.4.

| Operation | Assembly | Class and method |
| --- | --- | --- |
| SCR files | [Nova.LCT.GigabitSystem.CommonInfoAccessor.dll](../native/dll/Nova.LCT.GigabitSystem.CommonInfoAccessor.dll) | `ScreenInfoAccessor.LoadDviScreenInfoFromFile` / `SaveDviScreenInfoToFile`, `SoftWareSpaceAnalyser.ArrayToDviScreenInfo` / `DviScreenInfoToArray` |
| Active screen geometry | `Nova.LCT.GigabitSystem.LEDConfigAccessor.dll` | `ScreenCofigAccessorNew.SendScreenInfoToHW` and `ScannerPositionFileCreator.WriteScannerPositionFile`. [Native XY table request](../native/generated/api/SetEthernetPortScannerXYBuffer.ts). |
| Sender topology | [Nova.LCT.GigabitSystem.CommonInfoAccessor.dll](../native/dll/Nova.LCT.GigabitSystem.CommonInfoAccessor.dll) | `ScreenInfoAccessor.LoadDviScreenInfoFromHW` / `SaveDviScreenInfoToHW`, `NewScreenDataConvertor.GetDeviceScreenData`, `NewSoftSpaceBasicAccessor.CompressFile` / `ConstructSpaceHeader` |
| SCFG | `NovaLCT.exe` and `Nova.LCT.GigabitSystem.LEDScreenConfig.dll` | `FrmSysConfigMode.DeserializeSysConfigFile`, `Form_LEDScreenConfig.SaveSystemConfig`, `SystemParameterConfigXmlSerializer.Get` |
| Compile ICN2053 brightness edits | [Nova.LCT.GigabitSystem.DataClass.dll](../native/dll/Nova.LCT.GigabitSystem.DataClass.dll) and `Nova.LCT.GigabitSystem.LEDConfigAccessor.dll` | `ScanBoardProperty.ToArray`, `ScannerPropertyDataProcess.GetDataSendData`, `ScannerPropertyWriterNew.SendParametersToAllScanBd`. [Supported edits](./EDIT-RCFGX.md) |
| RCFGX archive and RCCB | `Nova.LCT.GigabitSystem.LEDScreenConfig.dll` | `RcfgxOperation.GetScanBordInfo` / `SaveScanProToFile`, `BackUpFileSaver.GetScannerBinData` |
| Read one card and construct RCCB | `ScanBoardFormatPainter.dll` | `FormatPainter.InitRegisterAddr`, `ReadFormatPainterData`, `GetScanBoardPropertyByData`, `AdditionalRegisterAddr` and `ScannerReaderOperate.SetBinData` / `GetScannerBinData`. The UI entry is `UC_ScanBoard.crystalButton_loadFromScanBoard_Click` in `Nova.LCT.GigabitSystem.LEDScreenConfig.dll`. |
| Decode live XML fields | [Nova.LCT.GigabitSystem.DataClass.dll](../native/dll/Nova.LCT.GigabitSystem.DataClass.dll) | `ScanBoardProperty.FromArray`, `CustomTransform.HWChipTypeToRealChipType`, `ChipICN2053RegistorConfig.FromBytes` |
| Apply a selected card's BIN | `Nova.LCT.GigabitSystem.LEDScreenConfig.dll` and `Nova.LCT.GigabitSystem.LEDConfigAccessor.dll` | `BINScannerDataSender.SendScannerData` calls `ScanBoradParamAccessor.SendConfigArray`. [SetRcfgxKillMode](../native/generated/api/SetRcfgxKillMode.ts) · [WriteCorrectionDataToScan](../native/generated/api/WriteCorrectionDataToScan.ts) |
| Packet layout and legacy screen operations | [Nova.Equipment.Protocol.TGProtocol.dll](../native/dll/Nova.Equipment.Protocol.TGProtocol.dll) | `TGProtocolParser.ReadAllStatus`, `ReadGlobalBrightness`, `SetGamma`, `SetReturnFactoryValues`. |
| Controller capabilities | `Nova.LCT.GigabitSystem.DataClass.dll` | `CustomTransform` supplies model, complex-screen and port information. The MCTRL1600 has 16 ports, the MCTRL2000 has 20 and AL fiber output defaults to 40 logical ports. |
| Stereo input | `Nova.LCT.GigabitSystem.LEDScreenConfig.dll` | `Sender3DService.Get3DModel` |
| Cabinet mapping | `Nova.LCT.GigabitSystem.LEDScreenConfig.dll` and `Nova.LCT.GigabitSystem.LEDConfigAccessor.dll` | `UC_LEDScreen_Multiply.crystalButton_Mapping_Click` calls `ScreenMappingAccessor.SetMapping`. [Native request](../native/generated/api/WriteScanerMapping.ts) |
