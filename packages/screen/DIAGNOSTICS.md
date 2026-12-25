<!-- cspell:ignore Scaner Refrsh Modle Bord -->

# Screen diagnostics

## Cabinet addresses and coordinates

After `await controller.readTopology()`, use `controller.getScreenCabinets(0)` for the first
screen or `getScreenCabinets(screen)` for a decoded layout. Both return independent objects
with zero-based `sender`, `port`, `receivingCard`, `column` and `row`. The rectangle
(`left`, `top`, `width`, `height`) uses absolute layout pixels before hardware zoom. Empty
slots are omitted. Complex screens without grid indices use numeric X and Y order.
The layout describes the expected wiring. Check each address separately for communication.

```ts
const cabinets = controller.getScreenCabinets();
const report = await controller.diagnoseScreen({ receivingCards: cabinets });
```

The existing `getCabinetPosition(screen, sender, port, card)` returns the position or
`null` for an absent address. Port-wide writes still affect every receiver on the selected ports.

## Identify and test cabinets

These commands change the visible output. Use them during commissioning with the operator's
agreement. They target one receiver at a time and never save to flash. A confirmed register
value establishes the selected mode. Check the actual colors, orientation and cabinet position
visually on the LED modules.

```ts
import { TestModeEnum } from '@novastar/screen';

const target = { sender: 0, port: 0, receivingCard: 0 };
const original = await controller.readReceivingCardTestMode(target);
await controller.identifyCabinet(target, { durationMs: 500 });

const stop = new AbortController();
// Connect the operator's Stop button to stop.abort().
await controller.runCabinetTest(controller.getScreenCabinets(0), {
  modes: [TestModeEnum.Red_Mode, TestModeEnum.Green_Mode, TestModeEnum.Blue_Mode],
  durationMs: 750,
  signal: stop.signal,
  onStep: ({ target, mode }) => console.log(target, mode),
});
```

`identifyCabinet` defaults to red for 1000 ms. `runCabinetTest` defaults to red, green
and blue for 1000 ms each. Other patterns include white, horizontal, vertical and diagonal
lines and grayscale. Availability depends on receiver firmware. The callback runs after the
mode is verified, before the timed hold. Keep it short and avoid waiting for another operation
queued on the same controller. A second read checks the mode at the end of each hold.
If it changed, the sequence stops and reports the address and both modes. These two samples
cannot detect a change that was reversed between reads.

For a common hold across an explicit list of responding cards, use
`await controller.runCabinetGroupTest(cabinets, { durationMs: 750, signal: stop.signal })`.
It accepts the same options and defaults as `runCabinetTest`. It reads every original mode
before the first write. Each pattern is applied and verified one address at a time, so
transitions are staggered. The shared timer starts after the last callback. Duplicate
addresses are tested once, using the first input index for `onStep`. Restoration continues
after individual errors and reports every address that could not be confirmed.

All temporary helpers read the original mode before the first write on each card. They refuse to
interrupt special modes such as freeze. A failure or cancellation stops the sequence and
the helper attempts to restore and verify the exact original mode, even after a lost write
acknowledgement. Wait for the promise to settle before disconnecting. An `AggregateError`
means restoration could not be confirmed. Its message gives the original mode and address.
If the connection drops, reconnect and check the mode before resuming.

For manual control, `await controller.setReceivingCardTestMode(target, mode)` writes a
defined `TestModeEnum` value and reads it back. The mode stays active until changed.
Use the saved `original` value to restore it. All five standalone functions accept an open
session as their first argument. Give them exclusive access during a test. The controller
serializes the mode commands, including the existing port-wide `WriteDisplayMode`.

The register operations follow NovaLCT 5.9.4, `Nova.Equipment.Protocol.TGProtocol.dll`,
`TGProtocolParser.ReadSelfTestMode`, `ParseSelfTestMode` and `SetSelfTestMode`.
The temporary sequence, cancellation and verification are library features.

On an MCTRL660 Pro over native USB with an ICN2053 receiver, a 128 × 64 module on X1
showed red, green and blue in sequence and returned to the sender's test image. In a separate
long test the receiver reverted to its original mode before the requested interval ended.
The sender's own test generator and the receiver's test mode are independent. With no input
and no sender test image, returning to normal may leave the panel dark.

## Communication

Use `diagnoseScreen(session, options?)` to check communication with a sender and expected receiving cards on an open session. This works before loading screen configuration. Supply zero-based addresses from your wiring or a previously loaded topology.

```ts
import { diagnoseScreen } from '@novastar/screen';

const report = await diagnoseScreen(session, {
  senders: [0],
  receivingCards: [
    { sender: 0, port: 1, receivingCard: 0 },
    { sender: 0, port: 1, receivingCard: 2 },
  ],
});

for (const sender of report.senders) {
  console.log(sender.sender, sender.controller);
  for (const card of sender.receivingCards) {
    console.log(card.target, card.status);
  }
}
```

The function includes the sender of every requested receiving card and deduplicates addresses. With no supplied addresses, it probes sender 0. The regular diagnostic sends addressed read requests only. It uses the session's current request timeout and checks every requested receiving card even when its sender model probe fails.

`controller.diagnoseScreen()` uses the senders and individual card addresses from the last loaded layout. Before discovery it probes sender 0. Pass `senders` to restrict the cached layout to those senders. Pass `receivingCards` to supply the exact card list, including an empty list for a sender-only probe. The standalone form has no layout cache.

| Probe outcome | Meaning |
| --- | --- |
| `ok` | A valid reply; the value contains a numeric sender model ID or decoded receiving-card monitor telemetry. Use the individual `IsValid` flags for temperature, humidity and other sensor readings. |
| `timeout` | No reply within the session's timeout, or a protocol timeout reply. In the latter case the result includes the ACK. |
| `negative-ack` | The device replied with an error. The result includes the original ACK code. |
| `invalid-response` | A successful ACK carried an unexpected payload length. The result includes the expected and received sizes in bytes. |

A valid reply establishes communication at the probed address. The screen's visual output and cabinet placement require separate evidence. A timeout alone cannot identify the cause. Invalid or wildcard targets reject before any requests. A transport failure such as a closed connection rejects the call.

## Receiving-card models

Pass `model: true` to `diagnoseReceivingCard` or `diagnoseScreen` on a controller or an open
session. By default, both skip model reads. Each valid status reply enables one addressed
read of the 16-bit model ID. A timeout, negative ACK or invalid length on this read appears
in `card.model` alongside the original status and any Ethernet counter result.

```ts
const target = { sender: 0, port: 0, receivingCard: 0 };
const { model } = await controller.diagnoseReceivingCard(target, { model: true });
if (model?.outcome === 'ok') {
  const { modelId, models, hardwareId } = model.value;
  console.log(modelId.toString(16), models.map((candidate) => candidate.name));
  if (hardwareId) console.log(hardwareId);
}
```

For example, `0x4508` identifies A5S. ID `0x4301` returns MRV330Q-X, MRV332-X and MRV336
in catalog order. An unknown ID still produces `ok` with the original ID and an empty
`models` array. The capability flags on each candidate describe its NovaLCT catalog entry.

When multiple candidates share an ID and at least one specifies a hardware ID, diagnostics
read one extra byte from the same receiver. For `0x4106`, byte `0x50` selects MRV412-N and
`0x51` selects MRV416-N. A failed read, an `unavailable` marker or an unmatched hardware ID
keeps the full candidate list. Inspect `model.value.hardwareId` for the separate outcome.

## Port summary and comparison

Request `summary: true` for one scan. Pass `previous` from the same connection and unchanged
wiring for a comparison. Neither option adds device requests. Leave both out for the original
report shape. The pure function `analyzeScreenDiagnostics(current, previous?)` also works on
saved reports and does not change them.

```ts
const first = await controller.diagnoseScreen({ bitErrors: true, summary: true });
// After the desired measurement interval, using the same controller and wiring
const next = await controller.diagnoseScreen({ bitErrors: true, previous: first });
for (const port of next.summary?.ports ?? []) {
  console.log(port.sender, port.port, port.respondingCards, port.expectedCards);
  if (port.suspectedBreak) console.log('Inspect this link', port.suspectedBreak);
  for (const counter of port.bitErrors) {
    if (counter.change === 'increased') console.log(counter.receivingCard, counter.delta);
  }
}
```

The summary counts successfully probed senders and receivers. Each port separates timed-out
addresses (`missingCards`), negative acknowledgements and invalid replies. A missing address
means a timeout on this scan. Optional sender counts (`reportedCount`) may be cached and
never create inferred addresses. All indices start at zero.

`suspectedBreak` marks a link to inspect when the sender replied, cards from zero through
`after` all responded and every remaining address from `firstMissing` timed out. The
probed indices must be consecutive. This observation alone cannot distinguish a cable fault,
a powered-off card or incorrect expected wiring. Sparse selections, a completely silent port
and failures followed by good replies do not produce a link guess.

Only valid counter reads appear in the summary. Comparisons require matching sender model,
sender address, port and card. An initial count is a `baseline`. A lower count (`decreased`)
can indicate a reset or wrap. Two maximum values (`saturated`) cannot establish stability.
These cases have no delta. `cardsWithNewErrors` counts only observed increases. Always check
the raw probes for unavailable measurements before interpreting zero increases.

## Ethernet bit errors

Use `controller.diagnoseReceivingCard(target, { bitErrors: true })` for one address without a
sender probe. Use `controller.diagnoseScreen({ bitErrors: true })` for the loaded screen.
The standalone forms take a session first. By default neither operation reads the counter.

```ts
const target = { sender: 0, port: 0, receivingCard: 0 };
const { status, bitErrors } = await controller.diagnoseReceivingCard(target, { bitErrors: true });
if (status.outcome !== 'ok') console.log('Status probe failed', status);
else if (bitErrors?.outcome === 'ok') console.log('Ethernet bit errors', bitErrors.value);
else console.log('Counter unavailable', bitErrors);
```

The counter probe runs only after a valid card status. A failed counter read leaves the card
status intact. The value is an unsigned 16-bit count, not a percentage or a rate per second.
An `unavailable` marker can indicate that counting has not started. On MCTRL300 with a
0x4621 receiver we observed `ff 00 00` before starting and `05 00 00` afterwards.
The same MCTRL300 also returned `05 00 00` with a timeout ACK when the card stopped
responding. Only a successful ACK makes those bytes a valid zero count.

Only after the operator agrees to discard the current count, call
`await controller.startBitErrorMeasurement(target)` (or `startBitErrorMeasurement(session, target)`).
It clears and enables counting on one card. Read the counter again after acknowledgement.
A timeout leaves the result uncertain. The library never automatically resets a saturated
counter, retries a reset, or broadcasts one when a diagnostic window opens.

NovaLCT 5.9.4 sources:
`Nova.Equipment.Protocol.TGProtocol.dll`, `TGProtocolParser.ReadBitErrorRateData`,
`ParseBitErrorRateData` and `WriteBitErrorRateClearData`.
`Nova.LCT.GigabitSystem.UI.BitErrorRateDetection.dll`,
`Form_BitErrorRateMain.ReadErrorBitNum`, `ReadErrorInfo`, `Form_BitErrorRateMain_Load`
and `WriteIsClearAndOpenErrorBitEnable`. The separate Ethernet disconnection counter
in `ReadErrorBitCount` is a different measurement.

## Receiver counts by port

Pass `receiverCounts: 'read'` to read the sender's last available count table. Omit the option to skip the count. Pass `receiverCounts: 'refresh'` to start a new measurement on each addressed sender. Refresh writes a volatile measurement trigger and waits for its ACK. It then reads the count table after 3000 ms, retrying up to three reads in total while the table reports a non-ready state. A failed trigger, timeout or negative ACK is reported under `receiverCounts`.

The firmware may leave the table in a non-ready state or return an unsupported-command ACK. Ready tables list the receiver count per reported port and omit inactive ports. Counts provide a wiring cross-check and contain no individual card addresses or cabinet coordinates. Applying or saving configuration is outside these operations.

On a physical MCTRL300 at 115200 baud, the model probe returned ID 1 and
`ReadAllStatus` succeeded for the ICN2053 receiver at 0/0/0. This sender timed
out on both the count-table read and the refresh trigger. Its individual card
remained reachable throughout the test.

## NovaLCT reference

The sender, receiving-card and count requests use `TGProtocolParser.ReadControllerModelId`, `ReadAllStatus`, `ReadScanerCountOfSenderCard` and `WriteSenderCardToGetScanerCount` from [Nova.Equipment.Protocol.TGProtocol.dll](../native/dll/Nova.Equipment.Protocol.TGProtocol.dll).

NovaLCT 5.9.4 uses `TGProtocolParser.ReadScanCardModle` and `ParseScanCardModle` in the same
protocol assembly. Model names and capabilities come from
[ScanBordInfo.xml](../native/dll/ScanBordInfo.xml). The additional hardware read follows
`Nova.LCT.GigabitSystem.Monitor.HWStatusMonitor.ReadScanBordHardWareID` and
`ReadHWAllStatusCompleteRequest` in `Nova.LCT.GigabitSystem.HWStatusMonitor.dll`.

NovaLCT.exe 5.4.2101.2901 uses `Nova.GigabitController.FormMain.timerRefrshScanCard_Tick`, `WriteSenderCardToGetScanerCount`, `ReadScanerCountOfSenderCard` and `RequestComplete2` for its recurring count of sender 0. This API performs one measurement per explicitly selected sender and leaves the count table available to subsequent reads. The count reply uses state 2 for a ready table and three-byte records with a port state and a little-endian count. A port state of 0 skips the record and 255 ends the table.
