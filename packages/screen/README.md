# @novastar/screen

<!-- cspell:ignore OSCFG Oscfg readback Cofig Configurator RCCB reseiving SoftWareSpaceAnalyser GetScanBordInfo ScanBoradParamAccessor Scaner -->

Go to [API](https://sarakusha.github.io/novastar/modules/_novastar_screen.html) documentation.

## Contents

- [Installation](#installation)
- [NovaLCT configuration files](#novalct-configuration-files)
  - [Apply an RCFGX to one receiving card](#apply-an-rcfgx-to-one-receiving-card)
  - [Read one receiving card and save its RCFGX](#read-one-receiving-card-and-save-its-rcfgx)
  - [Read, apply and save an entire screen layout](#read-apply-and-save-an-entire-screen-layout)
  - [Full configuration backups](#full-configuration-backups)
  - [NCP cabinet packages](#ncp-cabinet-packages)
- [Usage](#usage)
- [Show cabinet numbers during installation](#show-cabinet-numbers-during-installation)
- [ScreenConfigurator reference](#screenconfigurator-reference)
- Additional guides: [diagnostics](./DIAGNOSTICS.md), [calibration](./CALIBRATION.md),
  [RCFGX verification](./VERIFY-RCFGX.md), [RCFGX editing](./EDIT-RCFGX.md), [OSCFG](./OSCFG.md)

## Installation:

Using npm:

```bash
$ npm install --save @novastar/screen@latest
```

or yarn:

```bash
$ yarn add @novastar/screen@next
```

## NovaLCT configuration files

The file functions run synchronously. `load…(path)` and `save…(path, config)` work on disk.
`decode…(buffer)` and `encode…(config)` work in memory.

| Format | File functions | Buffer functions | Contents |
| --- | --- | --- | --- |
| `.scfg` | `loadSystemConfig`, `saveSystemConfig` | `decodeSystemConfig`, `encodeSystemConfig` | Native `SystemParameterConfig`, including redundancy, receiving-card properties and the embedded screen description. |
| `.scr` | `loadScreenConfig`, `saveScreenConfig` | `decodeScreenConfig`, `encodeScreenConfig` | DVI input, screen geometry and wiring, adjustment parameters and optional sender modulation. |
| `.rcfgx` | `loadReceivingCardConfig`, `saveReceivingCardConfig` | `decodeReceivingCardConfig`, `encodeReceivingCardConfig` | A `ReceivingCardConfig` containing XML properties and, when present, the original RCCB register data. |
| `.oscfg` | `loadOscfg`, `saveOscfg` | `decodeOscfg`, `encodeOscfg` | Screen topology, sender metadata, receiving-card files and their physical address map. |

Edit the object returned by `loadSystemConfig` to retain its original XML, including
unknown nodes. A new system configuration can also be encoded from a native model.
When `ScreenCfgInfo` is present, its bytes can be decoded as a screen topology.

```ts
import {
  decodeScreenConfig, loadSystemConfig, ReceivingCardConfig,
  saveReceivingCardConfig, saveScreenConfig,
} from '@novastar/screen';

const system = loadSystemConfig('installation.scfg');
if (system.ScreenCfgInfo?.length) {
  const topology = decodeScreenConfig(Buffer.from(system.ScreenCfgInfo));
  saveScreenConfig('installation.scr', topology);
}
if (system.SacnBdProp) {
  const receiver = ReceivingCardConfig.fromProperty(system.SacnBdProp, 'cabinet');
  saveReceivingCardConfig('cabinet.rcfgx', receiver);
}
```

`ReceivingCardConfig.fromProperty` creates an XML-only archive. With a paired ICN2053
RCCB, changes to the six supported brightness properties can be saved and sent directly.
Use `{ discardBinary: true }` to save other edits for the NovaLCT editor. This writes
the vendor's two-byte XML-only marker. [Editing and compiling an RCFGX](./EDIT-RCFGX.md)

Saving an unchanged archive preserves its original bytes. `loadScanBoardConfig(path)`
provides the older tuple form `[property, records]`, with an empty list for XML-only files.

### Apply an RCFGX to one receiving card

```ts
import { loadReceivingCardConfig, ScreenConfigurator } from '@novastar/screen';
import type { SessionAPI } from '@novastar/screen';

async function configureCabinet(session: SessionAPI) {
  const config = loadReceivingCardConfig('cabinet-with-bin.rcfgx');
  const controller = new ScreenConfigurator(session);
  await controller.applyReceivingCardConfig({ sender: 0, port: 1, receivingCard: 2 }, config);
}
```

The example targets the third card on the second port of the first sender. The physical
address is sufficient, so `reload()` is optional. The standalone form is
`applyReceivingCardConfig(session, target, config)`. `getReceivingCardParameters(config)`
returns a fresh copy of the validated RCCB records for inspection. An absent BIN,
an unsupported edit, or a wildcard address cause the operation to reject
before the first write.

The transfer follows the regular addressed BIN path in NovaLCT 5.9.4. It sends kill
mode, waits 100 ms, writes eligible records in file order with their specified delays,
and closes thermal compensation if that record is absent. Each write requires an ACK,
including the setup and final command. A failure stops the sequence and earlier writes
may already have taken effect. The API adds no flash-save step. Additional register
writes depend on the file. The two request factories come from `@novastar/native`.
[SetRcfgxKillMode](../native/generated/api/SetRcfgxKillMode.ts) ·
[WriteCorrectionDataToScan](../native/generated/api/WriteCorrectionDataToScan.ts)

### Read one receiving card and save its RCFGX

```ts
import { saveReceivingCardConfig, ScreenConfigurator } from '@novastar/screen';

const controller = new ScreenConfigurator(session);
const card = { sender: 0, port: 1, receivingCard: 2 };
const snapshot = await controller.readReceivingCardConfig(card);
saveReceivingCardConfig('cabinet.rcfgx', snapshot);
console.log(snapshot.observed.Width, snapshot.observed.StandardLedModuleProp.DriverChipType);
```

Indices are zero-based. The standalone form is `readReceivingCardConfig(session, card)`.
The reader requests the live registers from that address, including capability-dependent
point tables, gamma and driver RAM. It requires no topology discovery. `snapshot.registers`
contains the original register buffers. `snapshot.observed` contains the fields decoded
into XML, including the supported driver, dimensions, brightness, and applicable tables.
For ICN2053, this includes the driver-specific brightness byte `RealBrightnessOf2053`.
The ordinary `snapshot.property` also includes the defaults supplied by the native XML model.
Chip-specific XML decoding includes ICN2053 and ICN2050. The base timing fields come from the
parameter table. Some vendor chip plug-ins further adjust them for display in the editor. Other recognized
drivers retain their register data in the BIN. NovaLCT edits that rely on private driver
fields require a complete XML decoder for that driver.

For irregular cabinets the reader captures the active cabinet point table directly. The
read skips NovaLCT's cabinet-label latch command, so weight, voltage and other label data
are outside this snapshot. No requests write to the card. NCP-only cards reject RCFGX readback.
A missing register requiring NovaLCT's XML-to-BIN rebuild or a driver the XML model cannot
represent rejects export. Use `readReceivingCardRegisters(session, card)` to inspect the raw
tables and `missingRegisters` for supported RCFGX hardware.

On an MCTRL300 with an ICN2053 receiver, the LowGrayCode and NewOE reads sometimes
returned data from the preceding USB transfer even though the reply had the requested
address and a successful acknowledgement. For ICN2053 captures with 256-byte transfers,
the reader checks each optional table after reading two distinct pages of topology or
point data. When both prefixes follow the preceding page, the reader reports the address
in `snapshot.echoedRegisters` and keeps the raw reply in `snapshot.registers` for diagnostics.
The new RCFGX and OSCFG files omit those records, so applying them leaves the corresponding
tables on the target alone. Existing files are unchanged. Identical tables alone are insufficient
evidence. The extra reads are a safeguard specific to this library. NovaLCT 5.9.4 reads the
tables in `ScanBoardFormatPainter.dll` (`FormatPainter.InitRegisterAddr` and
`FormatPainter.ReadFormatPainterData`) and builds the RCCB in `ScannerReaderOperate.GetScannerBinData`.

The resulting file contains a compiled RCCB and can be passed to `applyReceivingCardConfig`.
To request nonvolatile storage of this one card's **current** active settings, explicitly call
`await controller.persistReceivingCardConfig(card)`. This sends the addressed
`SetParameterStore2SpiFlash` command and waits for its acknowledgement. Reading the card,
saving a file and applying an RCFGX do not issue this additional command.

### Where to find the original implementation

These names refer to NovaLCT 5.9.4. The C# spelling of each class and method is
preserved so it can be found directly in ILSpy.

| Operation | Assembly | Class and method |
| --- | --- | --- |
| SCR files | [Nova.LCT.GigabitSystem.CommonInfoAccessor.dll](../native/dll/Nova.LCT.GigabitSystem.CommonInfoAccessor.dll) | `ScreenInfoAccessor.LoadDviScreenInfoFromFile` / `SaveDviScreenInfoToFile`, `SoftWareSpaceAnalyser.ArrayToDviScreenInfo` / `DviScreenInfoToArray` |
| Active screen geometry | `Nova.LCT.GigabitSystem.LEDConfigAccessor.dll` | `ScreenCofigAccessorNew.SendScreenInfoToHW` and `ScannerPositionFileCreator.WriteScannerPositionFile`; see the [native XY table request](../native/generated/api/SetEthernetPortScannerXYBuffer.ts). |
| Sender topology | [Nova.LCT.GigabitSystem.CommonInfoAccessor.dll](../native/dll/Nova.LCT.GigabitSystem.CommonInfoAccessor.dll) | `ScreenInfoAccessor.LoadDviScreenInfoFromHW` / `SaveDviScreenInfoToHW`, `NewScreenDataConvertor.GetDeviceScreenData`, `NewSoftSpaceBasicAccessor.CompressFile` / `ConstructSpaceHeader` |
| SCFG | `NovaLCT.exe` and `Nova.LCT.GigabitSystem.LEDScreenConfig.dll` | `FrmSysConfigMode.DeserializeSysConfigFile`, `Form_LEDScreenConfig.SaveSystemConfig`, `SystemParameterConfigXmlSerializer.Get` |
| Compile ICN2053 brightness edits | [Nova.LCT.GigabitSystem.DataClass.dll](../native/dll/Nova.LCT.GigabitSystem.DataClass.dll) and `Nova.LCT.GigabitSystem.LEDConfigAccessor.dll` | `ScanBoardProperty.ToArray`, `ScannerPropertyDataProcess.GetDataSendData`, `ScannerPropertyWriterNew.SendParametersToAllScanBd`. [Supported edits and reference fixture](./EDIT-RCFGX.md) |
| RCFGX archive and RCCB | `Nova.LCT.GigabitSystem.LEDScreenConfig.dll` | `RcfgxOperation.GetScanBordInfo` / `SaveScanProToFile`, `BackUpFileSaver.GetScannerBinData` |
| Read one card and construct RCCB | `ScanBoardFormatPainter.dll` | `FormatPainter.InitRegisterAddr`, `ReadFormatPainterData`, `GetScanBoardPropertyByData`, `AdditionalRegisterAddr` and `ScannerReaderOperate.SetBinData` / `GetScannerBinData`. The UI entry is `UC_ScanBoard.crystalButton_loadFromScanBoard_Click` in `Nova.LCT.GigabitSystem.LEDScreenConfig.dll`. |
| Decode live XML fields | [Nova.LCT.GigabitSystem.DataClass.dll](../native/dll/Nova.LCT.GigabitSystem.DataClass.dll) | `ScanBoardProperty.FromArray`, `CustomTransform.HWChipTypeToRealChipType`, `ChipICN2053RegistorConfig.FromBytes` |
| Apply a selected card's BIN | `Nova.LCT.GigabitSystem.LEDScreenConfig.dll` and `Nova.LCT.GigabitSystem.LEDConfigAccessor.dll` | `BINScannerDataSender.SendScannerData` calls `ScanBoradParamAccessor.SendConfigArray`. The overload taking a sender byte, port byte and card index implements the selected address. |
| Packet layout and legacy screen operations | [Nova.Equipment.Protocol.TGProtocol.dll](../native/dll/Nova.Equipment.Protocol.TGProtocol.dll) | Search `TGProtocolParser` for the native method named in the JSDoc, for example `ReadAllStatus`, `ReadGlobalBrightness`, `SetGamma` or `SetReturnFactoryValues`. |

The edited repository fixtures were also read with the installed Windows assemblies
from NovaLCT 5.9.4. `SoftWareSpaceAnalyser.ArrayToDviScreenInfo` returned a DVI width
of 1664, 15 cards, the name `Lab 594` and a width of 68 for the edited receiver.
`SystemParameterConfigXmlSerializer.Get().Deserialize` read the SCFG frame rate of 48.
For the XML-only RCFGX, the BIN contained `00 00` and
`CustomTransform.LoadScanProFileBySuffix` read the XML as a 200-pixel-wide card with
brightness 42 and chip properties of type `Chip2053ExtendPropety`.
[Receiving-card model and XML reader](../native/dll/Nova.LCT.GigabitSystem.DataClass.dll)

Using register replies reconstructed from the Q8 fixture, NovaLCT 5.9.4 and this reader
produced identical 30,473-byte RCCB files with 34 records. NovaLCT opened the resulting
RCFGX and reported ICN2053, 200 × 320 pixels and brightness 255. This comparison used the
original Windows DLLs and fixture data.

### Read, apply and save an entire screen layout

```ts
import { loadScreenConfig, saveScreenConfig, ScreenConfigurator } from '@novastar/screen';

const controller = new ScreenConfigurator(session);
const before = await controller.readTopology();
saveScreenConfig('original.scr', before);

const layout = loadScreenConfig('installation.scr');
await controller.applyTopology(layout); // updates active geometry
```

Check the actual display before saving the new layout. Only when the result is
correct, explicitly persist it using the same controller:

```ts
await controller.persistTopology(layout);
```

To restore the original stored layout from the backup, use an open session and
discover the senders first (or reuse the already discovered controller):

```ts
const restore = new ScreenConfigurator(session);
await restore.readTopology();

const original = loadScreenConfig('original.scr');
await restore.applyTopology(original);
// Check the display before saving the restored layout.
```

```ts
await restore.persistTopology(original);
```

Keep the original SCR file until the new configuration has been verified.
An SCR backup is a snapshot of the stored topology, not a capture of all active
hardware registers. It cannot guarantee exact restoration of unsaved active settings.
A failed transfer may leave a partial update; neither operation is transactional.
For receiving-card settings as well, see [Full configuration backups](#full-configuration-backups).

`readTopology()` discovers already-addressed senders using read requests and returns an
independent SCR model. It accepts legacy DSCI, NSSD and CABS software spaces, plus supported
quick configurations. For NSSD and CABS, NovaLCT assembles cabinets across senders by screen
UUID and supplies default graphics input dimensions of 1440 × 900. On NSSD controllers the
reader also queries the virtual-mode settings. With a disabled map (zero), it skips the
inactive subpixel registers, which timed out on our MCTRL660 Pro. A failure to decode a required section rejects
the read.

Controller recognition, storage of the complex-screen flag and port counts follow
NovaLCT 5.9.4's `CustomTransform`. For example, discovery reports 16 ports for
MCTRL1600 and 20 for MCTRL2000. For AL fiber output, discovery uses the default
logical-port count of 40. [Controller capability definitions](../native/dll/Nova.LCT.GigabitSystem.DataClass.dll)

`applyTopology(layout)` uses the senders discovered by `readTopology()` or `reload()`.
It validates the screens, connections and supported routing modes before submitting native
DVI, port, cabinet and recalculation requests. Each targeted write requires an acknowledgement.
After success, the configurator's `screens` represent the applied layout. A transport failure
can leave earlier writes active. Distributor routing and unsupported controller-specific
modes are rejected before the first write.

For senders with separate video inputs, geometry is calculated per input. On supported
stereo senders, the live video-source setting selects the horizontal or vertical offset
for the right eye. NovaLCT reads this setting in `Sender3DService.Get3DModel` in
`Nova.LCT.GigabitSystem.LEDScreenConfig.dll`.

`persistTopology(layout)` writes cabinet descriptions to sender software space. As with
`save()`, the library prepares every target image before writing and preserves unrelated NSSD
sections. This stores the cabinet layout; the input geometry and receiver flash each have
their own hardware operations.

### Full configuration backups

`controller.exportOscfg()` captures a screen layout and its receiving-card configurations.
Use `saveOscfg(path, backup)` to write the archive. Check `backup.readErrors` for any cards
that could not be read. Use `controller.preflightOscfgRestore(backup, selection)` to see the
selected targets and check their compatibility before calling `controller.restoreOscfg`.
The archive layout, section selection and persistence options are documented in the
[OSCFG guide](./OSCFG.md).

### NCP cabinet packages

`@novastar/screen` can inspect and decode current NovaLCT cabinet (`.ncp`)
packages. Use `loadNcpConfigInfo` for metadata only, or `loadNcpConfig` to
extract the available cabinets, original RCCB binaries and register-write sequences:

```ts
import {
  getNcpDataGroupMapping,
  loadNcpConfig,
  loadNcpConfigInfo,
  reorderNcpDataGroupBlocks,
  saveNcpDataGroupOrder,
  sendNcpCabinetConfig,
} from '@novastar/screen';

const ncp = loadNcpConfigInfo('cabinet.ncp');
const decoded = await loadNcpConfig('cabinet.ncp');
console.log(decoded.cabinets[0].binary); // device-local Taurus ScreenService input
console.log(decoded.cabinets[0].firmware?.info); // model, package version and MCU/FPGA files
console.log(getNcpDataGroupMapping(decoded.cabinets[0])); // physical-to-logical DATA routing
const reordered = reorderNcpDataGroupBlocks(decoded.cabinets[0], [1, 0]);
await saveNcpDataGroupOrder('cabinet.ncp', 'cabinet-reordered.ncp', 0, [1, 0]);
await sendNcpCabinetConfig(
  session,
  reordered,
  {
    sender: 0,
    port: 0,
    receivingCard: 0,
  },
  {
    allReceivingCards: true,
    readinessTargets: [
      { sender: 0, port: 0, receivingCard: 0 },
      { sender: 0, port: 1, receivingCard: 0 },
    ],
  },
);
```

`getNcpDataGroupMapping` reports the assigned physical DATA ranges and their logical groups.
`reorderNcpDataGroupBlocks` accepts a complete permutation of equal-size consecutive blocks. Each
order item selects the physical DATA block assigned to that screen position. It updates the linked
coordinate columns in the irregular-cabinet point table (`0x04000000`) and returns a send-ready
cabinet copy without changing the decoded NCP or its embedded RCCB binary.
`saveNcpDataGroupOrder` writes a separately encrypted NCP, updates the selected cabinet RCCB binary
and its CRC, and retains the other package files. The source NCP is never overwritten by this API.

`sendNcpCabinetConfig` requires an explicit receiving-card address for readiness polling. By default
it writes only to that address. Set `allReceivingCards` to reproduce NovaLCT's **All Rv Cards** mode:
parameter writes use the broadcast address, while readiness polling still uses the explicit card.
Pass `readinessTargets` to verify every known receiving card after commands that require polling.
The connection should use 512-byte request chunks to match NovaLCT. The sender honors the command
delays and receiving-card readiness polling encoded in the RCCB; these waits are required for
configurations that contain large mapping tables. Progress callbacks include both parameter and
byte counts and fire after every transport chunk.

It does not flash firmware or multi-mode files embedded in an NCP. When
firmware is present, `decodeNcpConfig` validates its receiving-card model ID and listed files and
exposes both the original ZIP data and parsed metadata as `cabinet.firmware`. Applying that archive
to hardware remains the transport client's responsibility.

## Usage

`ScreenConfigurator` is a named export. Loading it registers the screen methods
on sessions created by `@novastar/codec`, `@novastar/net`, and `@novastar/serial`.
In CommonJS, use `const { ScreenConfigurator } = require('@novastar/screen')`.

```ts
import { ScreenConfigurator } from '@novastar/screen';
import { findNetDevices, net } from '@novastar/net';

async function main() {
  const [address] = await findNetDevices();
  if (!address) return;
  const session = net.open(address);

  const ctrl = new ScreenConfigurator(session);
  await ctrl.reload();
  // Get input DVI signal status
  const hasDVISignalIn = await ctrl.ReadHasDVISignalIn();
  // Request the brightness of the first receiving card on the screen.
  const firstCardBrightness = await ctrl.ReadFirstBrightness();
  for await (const brightness of ctrl.ReadBrightness()) {
    // Read the brightness of each receiving card on the screen.
  }
  // Write the specified brightness value to all receiving cards.
  await ctrl.WriteBrightness(80);
}
```

For a serial connection, pass the session returned by `serial.open` to the configurator.

```ts
import { ScreenConfigurator } from '@novastar/screen';
import { findSendingCards, serial } from '@novastar/serial';

const [port] = await findSendingCards();
if (port) {
  const session = await serial.open({ path: port.path, baudRate: 115200 });
  const ctrl = new ScreenConfigurator(session);
  await ctrl.reload();
}
```

When using the session directly, load the registration code once in your entry
point. TypeScript erases `import type` from the emitted JavaScript.

```ts
import '@novastar/screen';
import type { SessionAPI } from '@novastar/screen';
import { net } from '@novastar/net';

const session: SessionAPI = net.open('192.168.1.40');
const gamma = await session.ReadGamma(0, 0, 0);
```

## Show cabinet numbers during installation

NovaLCT calls this feature **Mapping** in **Screen Configuration → Screen Connection**.
Each supporting cabinet displays its Ethernet output port and position in that port's
daisy chain. For example, `P:05 #001` identifies the first cabinet on the fifth port.
The displayed numbers start at one. Some controllers also show the sender number.
[NovaLCT user manual, Screen Connection](https://oss.novastar.tech/uploads/2025/09/NovaLCT-LED-Configuration-Tool-for-Synchronous-Control-System-User-Manual-V5.8.0.pdf#page=31) ·
[MCTRL R5 label example, figure 7-10](https://oss.novastar.tech/uploads/2019/09/MCTRL-R5-LED-Display-Controller-User-Manual-V1.0.2.pdf#page=22) ·
[VX Pro label example, figure 5-3](https://oss.novastar.tech/uploads/2025/09/VX-Pro-Series-All-in-One-Controller-User-Manual-V1.1.1.pdf#page=18)

```ts
import { setTimeout as delay } from 'node:timers/promises';
import { ScreenConfigurator } from '@novastar/screen';

const screen = new ScreenConfigurator(session);
try {
  await screen.setMapping(true);
  await delay(10_000); // Allow time to inspect the physical cabinets.
} finally {
  await screen.setMapping(false);
}
```

The standalone form is `setMapping(session, enabled)`. Both forms work on an open
connection before discovery. Each call sends one command to every sender, port and
receiving card on that connection. One successful acknowledgement resolves the call.
A negative acknowledgement or a timeout rejects it. Firmware support determines whether
each cabinet displays the label. Call with `false` to return to the regular display.
The command leaves the wiring configuration in place and performs no flash save.

The NovaLCT 5.9.4 button calls `UC_LEDScreen_Multiply.crystalButton_Mapping_Click` in
`Nova.LCT.GigabitSystem.LEDScreenConfig.dll`, then `ScreenMappingAccessor.SetMapping` in
`Nova.LCT.GigabitSystem.LEDConfigAccessor.dll`. The accessor targets all three broadcast
addresses and requests an acknowledgement with a 1000 ms timeout. [Native request](../native/generated/api/WriteScanerMapping.ts) ·
[Original protocol assembly](../native/dll/Nova.Equipment.Protocol.TGProtocol.dll)

On the MCTRL300 serial test bench, the controller acknowledged both commands and
the receiver at 0/0/0 responded before and after the test. The bench had no LED
panel connected, so the displayed label was not visually verified.

## ScreenConfigurator reference

`new ScreenConfigurator(sessionOrConnection)` accepts a `SessionAPI` or a codec
`Connection`. The `session` property exposes the active session. Sender, port,
screen and card indices are zero-based.

### Topology and state

| Method or property | Behavior |
| --- | --- |
| `await reload()` | Discovers senders and reads screen topology, redundancy and modulation settings from supported controllers. |
| `devices`, `screens` | Read-only lists of discovered senders and configured screen layouts. A device entry includes its model, port count and maximum packet size. |
| `reduList`, `modulations` | Read-only lists of sender redundancy mappings and modulation settings loaded by `reload()`. Stored REDU sender and port numbers are one-based. Methods which take physical targets use zero-based indices. |
| `reset()` | Synchronously clears all four local lists. The connection stays open. |
| `await save()` | Writes the current screen topology to the software space of the senders it references. |
| `await readTopology()` | Discovers already-addressed senders using reads and returns an independent `ScrConfig` for `saveScreenConfig`. |
| `await setMapping(enabled)` | Shows or hides cabinet port and chain-position labels across the open connection. [Mapping example](#show-cabinet-numbers-during-installation) |
| `getScreenCabinets(screenIndex = 0)` | Map physical receiving-card addresses to cabinet rows, columns and layout pixels without I/O. [Cabinet coordinates](./DIAGNOSTICS.md#cabinet-addresses-and-coordinates) |
| `await readReceivingCardTestMode(target)` | Read one card's current `TestModeEnum` value. |
| `await setReceivingCardTestMode(target, mode)` | Set and verify one card's mode. Leaves the selected mode active. |
| `await identifyCabinet(target, options?)` | Highlight one card (default red for 1000 ms) and restore the original mode. |
| `await runCabinetTest(targets, options?)` | Test selected cards sequentially with cancellation and verified restoration. [Cabinet tests](./DIAGNOSTICS.md#identify-and-test-cabinets) |
| `await runCabinetGroupTest(targets, options?)` | Hold each pattern across selected cards and verify restoration on every touched card. [Cabinet tests](./DIAGNOSTICS.md#identify-and-test-cabinets) |
| `await diagnoseScreen(options?)` | Probe senders and expected receivers. Request `summary: true` for per-port results or pass `previous` to compare Ethernet counters. Optional receiver counts can use cached data or trigger a fresh measurement. [Screen diagnostics](./DIAGNOSTICS.md) |
| `await diagnoseReceivingCard(target, { bitErrors: true })` | Read one card's status and optional Ethernet error count without a sender probe or reset. The same option works with `diagnoseScreen`. |
| `await startBitErrorMeasurement(target)` | Clears and starts the counter on one addressed card. Waits for acknowledgement. [Ethernet bit errors](./DIAGNOSTICS.md#ethernet-bit-errors) |
| `await applyTopology(layout)` | Checks geometry against the discovered senders, then applies the layout to the active sender and receiving-card registers. |
| `await persistTopology(layout)` | Stores the supplied cabinet descriptions on the referenced senders after preparing every target image. |
| `GetScreenAllPort(screen, toRead = false)` | Returns `SenderIndex`, `PortIndex` and `ScanIndex` targets, plus backup sender and port indices where configured. Pass `true` for individual receiving cards. The default yields a group address for every output port used by the screen. |

Screen reads default to screen `0`. Use `for await` to read the cards in order.
A card that times out or returns an error acknowledgement yields `null`.
`ReadFirst…` methods stop at the first successful result and resolve to `null`
when there is none. An empty screen list yields no readings. An unknown
screen index in a loaded topology raises a `TypeError`.

### Receiving-card settings

| Configuration method | Result |
| --- | --- |
| `await readCalibrationSource(target)` | Reads the configured coefficient source for one card and returns `{ source, raw }`. Values are `receiving-card-flash`, `module-flash`, and `unknown`. Flash contents and the active correction mode are independent. The standalone form is `readCalibrationSource(session, target)`. [Native read](../native/generated/api/ReadCoefficientSource.ts) |
| `await inspectReceivingCardCalibration(target)` | Runs module-flash diagnostics on the card. Returns the configured source, hardware or coefficient verification level, and per-module results. [Calibration guide](./CALIBRATION.md) |
| `await persistReceivingCardCalibration(target)` | Saves the active normal coefficients from RAM to the selected card’s SPI flash. |
| `await restoreReceivingCardCalibration(target, options?)` | Rechecks the modules and loads their normal brightness/chroma coefficients into card RAM. Pass `{ persist: true }` to also save to the receiving card. [Module replacement example](./CALIBRATION.md) |
| `await readReceivingCardConfig(target)` | Captures one physical card's active registers as a saveable RCFGX. The result also exposes `observed` and `registers`. |
| `await verifyReceivingCardConfig(target, config)` | Compares the effective RCCB writes with active parameters on one card. Reports differences, failed reads and skipped ranges. [Verification guide](./VERIFY-RCFGX.md) |
| `await applyReceivingCardConfig(target, config)` | Compiles supported ICN2053 edits and sends the RCFGX records to one addressed card. Each write requires an acknowledgement. |
| `await persistReceivingCardConfig(target)` | Requests storage of the card's current parameters in SPI flash and waits for acknowledgement. |

The methods in this table also have standalone forms taking `session` first. The standalone
`readReceivingCardRegisters(session, target)` returns the raw tables and missing optional
registers. All take zero-based physical addresses.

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
`WriteBrightness` sends without waiting for acknowledgements and resolves to
`null`, including when it logs a transport failure. The other three writers
resolve to `true` when every addressed port acknowledges success, `null` when
there are no targets or no replies, and `false` for a device error or a mixture
of replies and timeouts. A transport exception can reject the operation.

### Inputs and hardware commands

| Method | Address and result |
| --- | --- |
| `ReadHasDVISignalIn(device = 0)` | Queries one sender. Resolves to `true` for a detected DVI input, `false` for no signal or an error acknowledgement, and `null` on timeout. |
| `ReadFuncCardLightSensor(sender = 0, port = 0, card = 0)` | Queries the ambient-light sensor on one function card. Returns the sensor's 15-bit reading scaled by two, or `null` for an invalid response or timeout. |
| `ReadAllFuncCardLightSensor()` | Async generator that queries function card `0` on every port of sender `0`. Uses four ports when device information is unavailable. |
| `ReadFirstFuncCardLightSensor()` | Resolves to the first successful reading from that scan, or `null`. |
| `SendRemoveDeadPixels()` | Issues the dead-pixel removal command to all senders, ports and receiving cards. Returns `true` on a successful acknowledgement, `false` on an error acknowledgement, or `null` on timeout. |
| `FactoryReset(sender = 0)` | Requests a factory reset on the sender at this index. Returns the numeric codec `ErrorType` acknowledgement (`0` for success), or `null` on timeout. |
