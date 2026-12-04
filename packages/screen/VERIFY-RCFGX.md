<!-- cspell:ignore Configurator Readback Lenth Borad -->

# Verify a receiving-card configuration

Use `ScreenConfigurator.verifyReceivingCardConfig(target, config)` after a send or to check a running card for drift. The standalone `verifyReceivingCardConfig(session, target, config)` accepts the same zero-based sender, port and receiving-card indices. Both versions use addressed reads only.

```ts
import { loadReceivingCardConfig, ScreenConfigurator } from '@novastar/screen';

const screen = new ScreenConfigurator(session);
const config = loadReceivingCardConfig('cabinet.rcfgx');
const target = { sender: 0, port: 1, receivingCard: 3 };
const report = await screen.verifyReceivingCardConfig(target, config);

for (const item of report.comparisons.filter(item => item.status === 'mismatch')) {
  console.log(item.field, item.expected, item.actual, item.firstDifferenceAddress);
}
console.log(report.status, report.skipped);
```

The expected values come from the RCCB records that the sender would apply. Later overlapping writes replace earlier bytes. Gaps in the writes stay outside the comparison. Supply a sendable RCFGX with compiled records. Supported edits to a paired ICN2053 configuration are compiled before comparison. [Editing an RCFGX](./EDIT-RCFGX.md) XML-only properties and editor metadata have no register values of their own in this report.

| Status | Meaning |
| --- | --- |
| `match` | All effective RCCB bytes were covered and matched. There were no skipped records, timing metadata or failed reads. |
| `mismatch` | At least one compared byte differed. Inspect `skipped` for additional limits on coverage. |
| `incomplete` | No difference was found in the compared spans, but at least one item was skipped or no bytes could be compared. A typical vendor file includes commands and therefore gives this status even when every comparable parameter matches. |

## Coverage

The report compares cabinet dimensions in pixels, module dimensions and counts, five common brightness bytes (0–255), the ICN2053-specific brightness byte, driver and decoder register codes, group counts and routing, active module and irregular cabinet point data, and the three 512-byte RGB gamma tables. It reports the native driver type decoded from the live card in `observedDriverChipType` when recognized. `DriverType`, `DriverAndDecoderSubtypes` and `ExtendedDriverType` in the comparisons are register values. Extended driver data is compared when the live main code selects it.

A complete integer includes expected and actual numeric values. For tables and partially written integers the report gives the starting register address, offset within the field, span length and count of differing bytes. On a difference, it also gives the first differing address and the two byte values there. Each contiguous span of a sparse table is reported separately.

Skipped entries carry a register address and byte count. The record index is zero-based. `not-applied` marks records skipped by the sender. `command` and `transfer-timing` mark operations and timing metadata that have no persistent register value to compare. `vendor-normalized` identifies the low-delay byte which NovaLCT resets to zero on export. `no-stable-readback` covers remaining bytes, including volatile status, chip-specific RAM, opaque commands and data outside the card's active table. A failed table read has reason `read-failed`, the affected field and the transport error message. A failed mandatory capability or parameter read, or an NCP-only receiver, rejects the operation.

The verifier uses the live capability and 512-byte parameter tables to select the regular or extended module point table and the active length of the cabinet point table. It issues table reads only where the RCCB supplied bytes inside these ranges. The comparison observes the running card across successive packets. Flash persistence and the visible image require separate checks.

The read sequence and table selection follow NovaLCT 5.9.4 `ScanBoardFormatPainter.dll`, `FormatPainter.ReadFormatPainterData` and `CalculateLenth`. The RCCB order and exclusions follow `Nova.LCT.GigabitSystem.LEDConfigAccessor.dll`, `ScanBoradParamAccessor.SendConfigArray`. Driver subtype decoding follows `ScanBoardProperty.FromArray`. [DataClass assembly](../native/dll/Nova.LCT.GigabitSystem.DataClass.dll) · [Native receiver address table](../native/generated/AddressMappingScanner.ts) · [Q8 cabinet fixture](../../cfg/Q8_ICND2153_40x40.rcfgx)
