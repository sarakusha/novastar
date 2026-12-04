<!-- cspell:ignore Configurator Readback Rcfgx -->

# Send an edited receiving-card configuration

Start with the paired XML and RCCB from a cabinet file or a capture of that same card.
Edit the property, save the archive and send it to the selected physical address.
The following example edits the overall brightness of an ICN2053 cabinet. Values
are register bytes from 0 to 255.

```ts
import { saveReceivingCardConfig, ScreenConfigurator } from '@novastar/screen';

const screen = new ScreenConfigurator(session);
const target = { sender: 0, port: 0, receivingCard: 0 };
const config = await screen.readReceivingCardConfig(target);
saveReceivingCardConfig('cabinet-original.rcfgx', config);

config.property.Brightness = 128;
saveReceivingCardConfig('cabinet-edited.rcfgx', config);
await screen.applyReceivingCardConfig(target, config);

const report = await screen.verifyReceivingCardConfig(target, config);
console.log(report.comparisons.find(item => item.field === 'Brightness'));
```

Saving, inspecting `config.binary`, extracting records with `getReceivingCardParameters`
and sending all compile the same bytes. Each send waits for the addressed write acknowledgements.
Verification reads back the active settings. Flash storage is a separate, explicit call to
`persistReceivingCardConfig(target)`. [Verification and coverage](./VERIFY-RCFGX.md)

## Supported edits

| ICN2053 property | Register in the native address table |
| --- | --- |
| `Brightness` | `GlobalBrightnessAddr` |
| `RedBright` | `RedBrightnessAddr` |
| `GreenBright` | `GreenBrightnessAddr` |
| `BlueBright` | `BlueBrightnessAddr` |
| `VRedBright` | `VRedBrightnessAddr` |
| `RealBrightnessOf2053` | `GlobalBrightnessOf2053Addr` |

These fields accept integers from 0 to 255 and may be edited together. The compiler
checks the driver and the original value of every changed register, updates the
payload and recalculates the RCCB checksum. Other record bytes, order, delays
and vendor headers are preserved. An unsupported change, absent register or
conflicting baseline rejects the entire edit before the first device write.
Changes to geometry, gamma or driver parameters can be saved for the NovaLCT
editor with `{ discardBinary: true }`. Gamma edits in particular also require
new lookup tables. [Native register addresses](../native/generated/AddressMapping.ts)

## Compile an XML-only edit with its original file

```ts
import { compileReceivingCardConfig, loadReceivingCardConfig } from '@novastar/screen';

const original = loadReceivingCardConfig('cabinet-original.rcfgx');
const edited = loadReceivingCardConfig('cabinet-xml-only.rcfgx');
const sendable = compileReceivingCardConfig(edited, original);
await screen.applyReceivingCardConfig(target, sendable);
```

Supply the original, unchanged archive containing the RCCB from which the XML-only
file was edited. Other XML settings, including unknown vendor elements, must
agree. An arbitrary XML-only file needs a full vendor compilation. For an edit
made directly on a paired file, `config.compile()` or `compileReceivingCardConfig(config)`
returns an independent, sendable snapshot.

## NovaLCT reference

The reference uses NovaLCT 5.9.4's `CustomTransform.LoadScanProFileBySuffix`,
`ScanBoardProperty.ToArray`, `ScannerPropertyDataProcess.GetDataSendData`,
and `ScannerPropertyWriterNew.SendParametersToAllScanBd` in record-only mode.
The test pairs the repository's Q8 XML with the 68-record vendor output
(11,241 bytes). It compares the complete rebuilt RCCB against two independent
vendor builds, one changing all five common brightness fields and one changing
the driver-specific byte. [Original Q8 file](../../cfg/Q8_ICND2153_40x40.rcfgx) ·
[DataClass assembly](../native/dll/Nova.LCT.GigabitSystem.DataClass.dll)
