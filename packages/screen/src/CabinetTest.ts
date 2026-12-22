import { setTimeout as wait } from 'node:timers/promises';

import AddressMapping from '@novastar/native/AddressMapping';
import { TestModeEnum } from '@novastar/native/TestMode';
import createReadSelfTestMode from '@novastar/native/api/ReadSelfTestMode';
import '@novastar/native/api/SetSelfTestMode';

import { assertReceivingCardTarget, type ReceivingCardTarget } from './ReceivingCardTarget';
import type { SessionAPI } from './Session';

const patterns = [
  TestModeEnum.Red_Mode,
  TestModeEnum.Green_Mode,
  TestModeEnum.Blue_Mode,
  TestModeEnum.White_Mode,
  TestModeEnum.HorizonLine_Mode,
  TestModeEnum.VerticalLine_Mode,
  TestModeEnum.InclineLine_Mode,
  TestModeEnum.GrayIncrease_Mode,
] as const;

/** Solid colors, line patterns and grayscale supported by the temporary test helpers. */
export type CabinetTestPattern = (typeof patterns)[number];

/** A single pattern confirmed by reading the register. Indices start at zero. */
export interface CabinetTestStep {
  readonly target: Readonly<ReceivingCardTarget>;
  readonly mode: CabinetTestPattern;
  readonly targetIndex: number;
  readonly modeIndex: number;
}

/** Options shared by temporary cabinet tests. */
export interface IdentifyCabinetOptions {
  /** Highlight pattern. Defaults to red. */
  readonly mode?: CabinetTestPattern;
  /** Time to hold each confirmed pattern in milliseconds. Defaults to 1000. */
  readonly durationMs?: number;
  /** Stop between requests or interrupt the hold. Restoration is never cancelled. */
  readonly signal?: AbortSignal;
  /** Called after verification and before the hold. Do not await queued operations on this controller. */
  readonly onStep?: (step: CabinetTestStep) => void | Promise<void>;
}

/** Run all selected patterns on each card in the supplied order. */
export interface CabinetTestOptions extends Omit<IdentifyCabinetOptions, 'mode'> {
  /** Non-empty list of patterns. Defaults to red, green and blue. */
  readonly modes?: readonly CabinetTestPattern[];
}

function checkMode(mode: number): asserts mode is TestModeEnum {
  if (!Number.isInteger(mode) || typeof TestModeEnum[mode] !== 'string')
    throw new RangeError(`Unknown receiving card test mode: ${mode}`);
}

/**
 * Read the current mode of one zero-based physical receiver. Rejects an unsuccessful ACK,
 * an incomplete reply or an unknown value. Does not change the display.
 * @see NovaLCT 5.9.4, Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadSelfTestMode and ParseSelfTestMode
 */
export async function readReceivingCardTestMode(
  session: SessionAPI,
  target: ReceivingCardTarget,
): Promise<TestModeEnum> {
  assertReceivingCardTarget(target);
  const { sender, port, receivingCard } = target;
  const reply = await session.connection.send(createReadSelfTestMode(sender, port, receivingCard));
  if (reply.data.length !== AddressMapping.SelfTestModeOccupancy)
    throw new Error(`Invalid self-test mode length: ${reply.data.length}`);
  const mode = reply.data[0];
  checkMode(mode);
  return mode;
}

async function verifyMode(session: SessionAPI, target: ReceivingCardTarget, mode: TestModeEnum) {
  const actual = await readReceivingCardTestMode(session, target);
  if (actual !== mode) {
    const { sender, port, receivingCard } = target;
    throw new Error(
      `Test mode mismatch at ${sender}/${port}/${receivingCard}: expected ${mode}, got ${actual}`,
    );
  }
}

/**
 * Set one zero-based receiver's mode and verify it by reading it back. Leaves that mode active.
 * Never broadcasts or saves to flash. A timeout can leave the result uncertain.
 * @see NovaLCT 5.9.4, Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.SetSelfTestMode and ReadSelfTestMode
 */
export async function setReceivingCardTestMode(
  session: SessionAPI,
  target: ReceivingCardTarget,
  mode: TestModeEnum,
): Promise<void> {
  const selected = { ...target };
  assertReceivingCardTarget(selected);
  checkMode(mode);
  const { sender, port, receivingCard } = selected;
  await session.SetSelfTestMode(sender, port, receivingCard, false, mode);
  await verifyMode(session, selected, mode);
}

const defaultModes = [
  TestModeEnum.Red_Mode,
  TestModeEnum.Green_Mode,
  TestModeEnum.Blue_Mode,
] as const;

// Node timers clamp larger delays to 1 ms.
const maxTimerMs = 2 ** 31 - 1;

function prepareTest(targets: readonly ReceivingCardTarget[], options: CabinetTestOptions) {
  const selected = targets.map((target) => ({ ...target }));
  const { durationMs = 1000, signal, onStep } = options;
  const modes = [...(options.modes ?? defaultModes)];
  if (!selected.length || !modes.length)
    throw new RangeError('Select at least one cabinet and pattern');
  selected.forEach(assertReceivingCardTarget);
  if (!Number.isInteger(durationMs) || durationMs < 1 || durationMs > maxTimerMs)
    throw new RangeError('Invalid cabinet test duration');
  if (modes.some((mode) => !patterns.includes(mode)))
    throw new RangeError('Invalid cabinet test pattern');
  return { selected, modes, durationMs, signal, onStep };
}

async function testGroup(
  session: SessionAPI,
  targets: Iterable<[number, ReceivingCardTarget]>,
  { modes, durationMs, signal, onStep }: ReturnType<typeof prepareTest>,
) {
  const cards = [];
  const seen = new Set<string>();
  // The protocol uses addressed, serial requests. Check every baseline before the first write.
  /* eslint-disable no-await-in-loop */
  for (const [targetIndex, target] of targets) {
    const key = `${target.sender}/${target.port}/${target.receivingCard}`;
    if (seen.has(key)) continue;
    seen.add(key);
    signal?.throwIfAborted();
    const original = await readReceivingCardTestMode(session, target);
    signal?.throwIfAborted();
    if (
      original !== TestModeEnum.Reserved1_Mode &&
      original !== TestModeEnum.Reserved2_Mode &&
      !patterns.some((mode) => mode === original)
    )
      throw new Error(`Cannot safely interrupt receiving card mode ${original} at ${key}`);
    cards.push({ target, targetIndex, original, key, touched: false });
  }

  const failures: unknown[] = [];
  try {
    for (const [modeIndex, mode] of modes.entries()) {
      for (const card of cards) {
        signal?.throwIfAborted();
        const { target, targetIndex } = card;
        // Even a lost write ACK may mean the receiver already changed mode.
        card.touched = true;
        await setReceivingCardTestMode(session, target, mode);
        signal?.throwIfAborted();
        await onStep?.({ target: { ...target }, mode, targetIndex, modeIndex });
      }
      await wait(durationMs, undefined, { signal });
      // On our MCTRL660 Pro the mode reverted during a long hold despite a successful first read.
      for (const { target } of cards) {
        signal?.throwIfAborted();
        await verifyMode(session, target, mode);
      }
    }
  } catch (error) {
    failures.push(error);
  }
  const unrestored = [];
  for (const { target, original, key, touched } of cards) {
    if (!touched) continue;
    try {
      await setReceivingCardTestMode(session, target, original);
    } catch (error) {
      failures.push(error);
      unrestored.push(`mode ${original} at ${key}`);
    }
  }
  /* eslint-enable no-await-in-loop */
  if (unrestored.length)
    throw new AggregateError(
      failures,
      `Could not confirm restoration of ${unrestored.join(', ')}`,
      { cause: failures.at(-1) },
    );
  if (failures.length) throw failures[0];
  signal?.throwIfAborted();
}

/**
 * Test each selected address in turn (default RGB, 1000 ms per pattern). Requires exclusive
 * use of the session. Checks the reported mode before and after each hold. Restores and checks
 * the original mode before continuing, including on failure or cancellation. Rejects on error,
 * with AggregateError when restoration cannot be confirmed. Does not save to flash.
 * @see NovaLCT 5.9.4, Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadSelfTestMode and SetSelfTestMode
 */
export async function runCabinetTest(
  session: SessionAPI,
  targets: readonly ReceivingCardTarget[],
  options: CabinetTestOptions = {},
): Promise<void> {
  const test = prepareTest(targets, options);
  for (const entry of test.selected.entries()) {
    // eslint-disable-next-line no-await-in-loop
    await testGroup(session, [entry], test);
  }
}

/**
 * Test an explicit group of zero-based receivers with one shared hold per pattern (default
 * RGB, 1000 ms each). Requires exclusive session access. Reads all originals first, then
 * writes and verifies each unique address in order, without broadcast or flash writes.
 * onStep uses the first input index for each address. Checks each mode after the hold.
 * Restores all touched cards even on failure or cancellation. Rejects on error, with an
 * AggregateError if any restore cannot be confirmed. Group timing is a library feature.
 * @see NovaLCT 5.9.4, Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadSelfTestMode and SetSelfTestMode
 */
export async function runCabinetGroupTest(
  session: SessionAPI,
  targets: readonly ReceivingCardTarget[],
  options: CabinetTestOptions = {},
): Promise<void> {
  const test = prepareTest(targets, options);
  await testGroup(session, test.selected.entries(), test);
}

/**
 * Highlight a single zero-based card (default red for 1000 ms), then restore its original mode.
 * Requires exclusive use of the session. Uses the same error handling as runCabinetTest.
 * @see NovaLCT 5.9.4, Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadSelfTestMode and SetSelfTestMode
 */
export function identifyCabinet(
  session: SessionAPI,
  target: ReceivingCardTarget,
  { mode = TestModeEnum.Red_Mode, ...options }: IdentifyCabinetOptions = {},
): Promise<void> {
  return runCabinetTest(session, [target], { ...options, modes: [mode] });
}
