// cspell:ignore Scaner
import { delay, ErrorType, type Packet } from '@novastar/codec';
import AddressMapping from '@novastar/native/AddressMapping';
import '@novastar/native/api/ReadAllStatus';
import '@novastar/native/api/ReadControllerModelId';
import '@novastar/native/api/ReadScanerCountOfSenderCard';
import '@novastar/native/api/WriteSenderCardToGetScanerCount';

import { HWStatus } from './HWStatus';
import { assertReceivingCardTarget, type ReceivingCardTarget } from './ReceivingCardTarget';
import type { SessionAPI } from './Session';

/** Result of one addressed register probe. ACKs are the original protocol codes. */
export type DiagnosticProbe<T> =
  | { readonly outcome: 'ok'; readonly value: T }
  | { readonly outcome: 'timeout'; readonly ack?: ErrorType.Timeout }
  | { readonly outcome: 'negative-ack'; readonly ack: ErrorType }
  | {
      readonly outcome: 'invalid-response';
      readonly expectedBytes: number;
      readonly actualBytes: number;
    };

export interface ScreenDiagnosticsOptions {
  /** Zero-based sender addresses. If neither list supplies addresses, probes sender 0. */
  readonly senders?: readonly number[];
  /** Expected physical addresses. Probes each listed card and adds its sender to the report. */
  readonly receivingCards?: readonly ReceivingCardTarget[];
  /**
   * Omit to skip counting. Use 'read' for the last available sender count or 'refresh' to
   * issue an addressed count trigger and poll up to three times, 3000 ms apart.
   */
  readonly receiverCounts?: 'read' | 'refresh';
}

export interface ReceivingCardDiagnostic {
  readonly target: Readonly<ReceivingCardTarget>;
  /** A successful reply carries monitor telemetry. Sensor readings have individual validity flags. */
  readonly status: DiagnosticProbe<ReturnType<HWStatus['toJSON']>>;
}

/** Receiver total reported by a sender for one zero-based output port. */
export interface ReceiverPortCount {
  readonly port: number;
  readonly count: number;
}

/** Firmware count table progress or result. */
export type ReceiverCountStatus =
  | DiagnosticProbe<readonly ReceiverPortCount[]>
  | { readonly outcome: 'not-ready'; readonly state: number };

export interface ReceiverCountDiagnostic {
  readonly mode: NonNullable<ScreenDiagnosticsOptions['receiverCounts']>;
  /** ACK of the measurement trigger. Present in refresh mode. */
  readonly trigger?: DiagnosticProbe<void>;
  /** Present after a read, including when a refresh succeeds in triggering but remains pending. */
  readonly status?: ReceiverCountStatus;
}

export interface SenderDiagnostic {
  /** Zero-based sender address on the session's connection. */
  readonly sender: number;
  /** Unsigned 16-bit controller model ID on success. */
  readonly controller: DiagnosticProbe<{ readonly modelId: number }>;
  readonly receivingCards: readonly ReceivingCardDiagnostic[];
  readonly receiverCounts?: ReceiverCountDiagnostic;
}

export interface ScreenDiagnosticsReport {
  readonly senders: readonly SenderDiagnostic[];
}

type AckFailure = Extract<DiagnosticProbe<never>, { outcome: 'timeout' | 'negative-ack' }>;

function ackFailure(ack: ErrorType | null): AckFailure | undefined {
  if (ack === null) return { outcome: 'timeout' };
  if (ack === ErrorType.Timeout) return { outcome: 'timeout', ack };
  if (ack !== ErrorType.Succeeded) return { outcome: 'negative-ack', ack };
  return undefined;
}

function readProbe<T>(
  reply: Packet | null,
  expectedBytes: number,
  decode: (data: Buffer) => T,
): DiagnosticProbe<T> {
  if (!reply) return { outcome: 'timeout' };
  const failure = ackFailure(reply.ack);
  if (failure) return failure;
  if (reply.data.length !== expectedBytes)
    return { outcome: 'invalid-response', expectedBytes, actualBytes: reply.data.length };
  return { outcome: 'ok', value: decode(reply.data) };
}

// NovaLCT.exe, Nova.GigabitController.FormMain.WriteSenderCardToGetScanerCount and RequestComplete2.
const countTriggerCardIndex = 255;
const countReady = 2;
const countEndMarker = 255;
const countPortRecordSize = 3;
const countRefreshInterval = 3000;
const countRefreshAttempts = 3;

function readReceiverCount(reply: Packet | null): ReceiverCountStatus {
  const result = readProbe(reply, AddressMapping.ScanCardCountOfSenderOccupancy, (data) => data);
  if (result.outcome !== 'ok') return result;
  const { value: data } = result;
  if (data[0] !== countReady) return { outcome: 'not-ready', state: data[0] };
  const counts: ReceiverPortCount[] = [];
  for (let offset = 1, port = 0; offset < data.length; offset += countPortRecordSize, port += 1) {
    const portState = data[offset];
    if (portState === countEndMarker) break;
    if (portState !== 0) counts.push({ port, count: data.readUInt16LE(offset + 1) });
  }
  return { outcome: 'ok', value: counts };
}

async function diagnoseReceiverCounts(
  session: SessionAPI,
  sender: number,
  mode: NonNullable<ScreenDiagnosticsOptions['receiverCounts']>,
): Promise<ReceiverCountDiagnostic> {
  if (mode === 'read')
    return {
      mode,
      status: readReceiverCount(await session.tryReadScanerCountOfSenderCard(sender)),
    };

  const ack = await session.tryWriteSenderCardToGetScanerCount(sender, 0, countTriggerCardIndex);
  const failure = ackFailure(ack);
  if (failure) return { mode, trigger: failure };
  const trigger = { outcome: 'ok', value: undefined } as const;
  let status: ReceiverCountStatus = { outcome: 'timeout' };
  for (let attempt = 0; attempt < countRefreshAttempts; attempt += 1) {
    // eslint-disable-next-line no-await-in-loop
    await delay(countRefreshInterval);
    // eslint-disable-next-line no-await-in-loop
    status = readReceiverCount(await session.tryReadScanerCountOfSenderCard(sender));
    if (status.outcome !== 'not-ready') break;
  }
  return { mode, trigger, status };
}

/**
 * Diagnose the specified senders and expected receiving cards on an open session. Addresses are
 * zero-based and deduplicated. By default, reads sender 0 if no addresses are supplied.
 * The default uses only addressed reads and works before screen discovery. Expected addresses
 * come from the caller. A valid reply establishes communication with the addressed device.
 * Timeout, negative ACK and invalid payload length are reported per probe. Transport failures
 * such as a closed connection reject the operation. Only receiverCounts: 'refresh' writes, to
 * start a volatile measurement on an addressed sender. Counts carry no cabinet mapping.
 * @see Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ReadControllerModelId, ReadAllStatus
 * @see NovaLCT.exe — Nova.GigabitController.FormMain.WriteSenderCardToGetScanerCount, ReadScanerCountOfSenderCard, RequestComplete2
 */
export async function diagnoseScreen(
  session: SessionAPI,
  { senders = [], receivingCards = [], receiverCounts }: ScreenDiagnosticsOptions = {},
): Promise<ScreenDiagnosticsReport> {
  if (receiverCounts !== undefined && receiverCounts !== 'read' && receiverCounts !== 'refresh')
    throw new TypeError('Invalid receiver count mode');
  const targets = new Map<number, Map<string, ReceivingCardTarget>>();
  for (const sender of senders) {
    assertReceivingCardTarget({ sender, port: 0, receivingCard: 0 });
    targets.set(sender, new Map());
  }
  for (const receivingCard of receivingCards) {
    const target = { ...receivingCard };
    assertReceivingCardTarget(target);
    let cards = targets.get(target.sender);
    if (!cards) {
      cards = new Map();
      targets.set(target.sender, cards);
    }
    cards.set(`${target.port}:${target.receivingCard}`, target);
  }
  if (targets.size === 0) targets.set(0, new Map());

  const report: SenderDiagnostic[] = [];
  for (const [sender, cards] of targets) {
    /* eslint-disable no-await-in-loop */
    const controller = readProbe(
      await session.tryReadControllerModelId(sender),
      AddressMapping.ControllerModelIdOccupancy,
      (data) => ({ modelId: data.readUInt16LE() }),
    );
    const cardResults: ReceivingCardDiagnostic[] = [];
    for (const target of cards.values()) {
      const status = readProbe(
        await session.tryReadAllStatus(sender, target.port, target.receivingCard),
        AddressMapping.Scanner_AllMonitorDataOccupancy,
        (data) => new HWStatus(data).toJSON(),
      );
      cardResults.push({ target, status });
    }
    const entry = { sender, controller, receivingCards: cardResults };
    if (receiverCounts)
      report.push({
        ...entry,
        receiverCounts: await diagnoseReceiverCounts(session, sender, receiverCounts),
      });
    else report.push(entry);
    /* eslint-enable no-await-in-loop */
  }
  return { senders: report };
}
