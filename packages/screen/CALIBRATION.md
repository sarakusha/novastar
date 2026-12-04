# Restore calibration after replacing an LED module

Use the replacement module's own factory coefficients when its flash contains them.
In NovaLCT, open **Tools → Calibration → Manage Coefficients → Module Flash**.
**View calibration coefficients in modules** tells the selected receiving card to load
the normal brightness and chroma coefficients into working memory. **Save calibration
coefficients to receiving cards** then copies the active coefficients to the card's
SPI flash. Both operations address every module on the selected receiving card.
The same flow applies to a COB module equipped with compatible flash.
[NovaLCT user manual, §6.1.3](https://oss.novastar.tech/uploads/2025/12/NovaLCT-LED-Configuration-Tool-for-Synchronous-Control-System-User-Manual-V5.8.1.pdf#page=54)

```ts
// Use an open controller connection. Indices start at zero.
const target = { sender: 0, port: 0, receivingCard: 0 };
const { source, flash } = await screen.inspectReceivingCardCalibration(target);
console.log(source, flash.status, flash.verification);
console.table(flash.modules);

if (flash.status === 'ready') {
  await screen.restoreReceivingCardCalibration(target); // Preview in RAM
}

// After inspecting the display, run this separately to reload and save to the card.
// await screen.restoreReceivingCardCalibration(target, { persist: true });
```

### Reading the report

- `readCalibrationSource(target)` reads one selector byte. `0` means receiving-card
  flash and `1` means module flash. Other values return `{ source: 'unknown', raw }`.
  This setting is independent of the presence of factory data in the replacement.
- `inspectReceivingCardCalibration(target)` reads the selector, runs flash diagnostics
  on the card and returns the addressed target, source and flash report. Module rows
  and columns start at zero. Geometry is in receiving-card pixels. Each slot includes
  its expected and observed flash state, the firmware's checksum, and the normal
  coefficients' presence and integrity when the firmware can report them.
- `flash.verification === 'coefficients'` means the receiver supports checking the
  stored data. A `ready` result requires presence and valid integrity for every
  expected flash. With `'hardware-only'`, `ready` means all expected chips responded
  and the other slots matched the layout. Their contents remain unknown. On these
  cards, preview the image before saving.

| Flash status | Interpretation |
| --- | --- |
| `ready` | All required checks passed at the reported verification level. |
| `no-topology` | The card returned an empty topology header. |
| `no-module-flash` | The reported layout contains no module flash. |
| `module-fault` | A slot disagrees with the layout or an installed flash has invalid geometry. |
| `no-coefficients` | At least one expected module reports missing normal coefficients. |
| `invalid-coefficients` | At least one expected module failed the stored-data integrity check. |
| `unverified` | The extended check could not establish presence or integrity. |

`restoreReceivingCardCalibration(target, options?)` runs the inspection again and
requires `ready` before loading. A source selector of `receiving-card-flash` still
allows a manual restore from the modules. Set `persist: true` to follow the load with
a save. The result contains the inspection and `persisted`. The library waits for
acknowledgement and card readiness after each write. If confirmation fails, the
promise rejects with the stage and transport error as its cause. A timed-out write
may already have taken effect. The method preserves the selector and correction mode.
For a visual comparison, check the image with calibration enabled on the receiving card.
Transport errors and malformed replies also reject during inspection.

All three methods also have standalone forms taking `session` first. They work before
topology discovery. The recovery uses the stored normal brightness/chroma data.
Creating replacement coefficients from camera measurements is a separate calibration
procedure. Low-grayscale and full-grayscale coefficient banks have their own commands.

### NovaLCT 5.9.4 reference

| Operation | Original implementation and native request |
| --- | --- |
| Source selector | `TGProtocolParser.ReadCoefficientSource` in `Nova.Equipment.Protocol.TGProtocol.dll`. [Native read](../native/generated/api/ReadCoefficientSource.ts) |
| Module check | `FlashCheckSyncService.ExecuteLightPlankVerifyPipeline`, `DefaultFlashCheckParser` and `UC_LightPlankFlash.Map06000CorrectnessByte` in `Nova.LCT.GigabitSystem.CorrectionConfig.dll`. Mode 4 tests flash hardware. Mode 9 reads coefficient presence and mode 10 adds integrity. [Native check](../native/generated/api/SetCheckModuleFlashCmd.ts) |
| Module flash → card RAM | `CoefficientOperateController.SendCoefficientReloadFromIIcFlashCmd` in `Nova.LCT.GigabitSystem.CorrectionController.dll`. [Native load](../native/generated/api/SetCoefficientReloadFromIIcFlash.ts) |
| Card RAM → card flash | `CoefficientOperateController.SendCoefficientStore2SpiFlashCmd` in the same DLL. [Native save](../native/generated/api/SetCoefficientStore2SpiFlash.ts) |

### Hardware check

On 2026-12-04 a MCTRL300 on COM4 with one receiver at `0/0/0` and no LED modules
returned source `0` and `hardware-only / no-topology`. The public restore with
`persist: true` stopped at this check. The trace contained reads and flash diagnostics
only. Successful loading, visual comparison and persistence across a power cycle
still need a receiver with populated module flash.
