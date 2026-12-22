// cspell:ignore Acks
import type {
  ReceivingCardDiagnostic,
  ScreenDiagnosticsReport,
  SenderDiagnostic,
} from './ScreenDiagnostics';

/** A valid counter on a responding card. A falling value has no reliable delta. */
export interface BitErrorComparison {
  readonly receivingCard: number;
  readonly current: number;
  readonly previous?: number;
  readonly delta?: number;
  readonly change: 'baseline' | 'increased' | 'unchanged' | 'decreased' | 'saturated';
}

/** Observations about a single sender output, in zero-based physical chain order. */
export interface PortDiagnostics {
  readonly sender: number;
  readonly port: number;
  /** Number of distinct addresses probed on this port. */
  readonly expectedCards: number;
  readonly respondingCards: number;
  /** Sender count when the optional count table was ready. May be cached. */
  readonly reportedCount?: number;
  /** Only timeouts are listed here. A timeout alone cannot establish a disconnection. */
  readonly missingCards: readonly number[];
  readonly negativeAcks: readonly number[];
  readonly invalidResponses: readonly number[];
  /** A continuous responding prefix followed only by timeouts. This is a wiring hypothesis. */
  readonly suspectedBreak?: { readonly after: number; readonly firstMissing: number };
  /** Only successful counter reads are included. See the raw report for other outcomes. */
  readonly bitErrors: readonly BitErrorComparison[];
}

/** Summary of requested addresses. No sender count is used to invent physical addresses. */
export interface ScreenDiagnosticsSummary {
  readonly senders: number;
  readonly respondingSenders: number;
  readonly expectedCards: number;
  readonly respondingCards: number;
  readonly timeouts: number;
  readonly negativeAcks: number;
  readonly invalidResponses: number;
  readonly cardsWithNewErrors: number;
  readonly ports: readonly PortDiagnostics[];
}

const maxBitErrors = 0xffff; // TGProtocolParser.ParseBitErrorRateData reads a UInt16.

function compareErrors(
  receivingCard: number,
  current: number,
  previous?: number,
): BitErrorComparison {
  const values = { receivingCard, current };
  if (previous === undefined) return { ...values, change: 'baseline' };
  if (current < previous) return { ...values, previous, change: 'decreased' };
  if (previous === maxBitErrors) return { ...values, previous, change: 'saturated' };
  return {
    ...values,
    previous,
    delta: current - previous,
    change: current === previous ? 'unchanged' : 'increased',
  };
}

function previousCounters(sender: SenderDiagnostic, previous?: SenderDiagnostic) {
  const counts = new Map<string, number>();
  if (
    previous?.controller.outcome === 'ok' &&
    sender.controller.outcome === 'ok' &&
    previous.controller.value.modelId === sender.controller.value.modelId
  ) {
    for (const { target, status, bitErrors } of previous.receivingCards)
      if (status.outcome === 'ok' && bitErrors?.outcome === 'ok')
        counts.set(`${target.port}:${target.receivingCard}`, bitErrors.value);
  }
  return counts;
}

function analyzeSender(sender: SenderDiagnostic, previous?: SenderDiagnostic): PortDiagnostics[] {
  const counters = previousCounters(sender, previous);
  const ports = new Map<number, Map<number, ReceivingCardDiagnostic>>();
  const counts = new Map<number, number>();
  const table = sender.receiverCounts?.status;
  if (table?.outcome === 'ok') {
    for (const { port, count } of table.value) {
      counts.set(port, count);
      ports.set(port, new Map());
    }
  }
  for (const entry of sender.receivingCards) {
    const { port, receivingCard } = entry.target;
    if (!ports.has(port)) ports.set(port, new Map());
    ports.get(port)!.set(receivingCard, entry);
  }

  return [...ports]
    .sort(([a], [b]) => a - b)
    .map(([port, entries]) => {
      const cards = [...entries].sort(([a], [b]) => a - b);
      const missingCards: number[] = [];
      const negativeAcks: number[] = [];
      const invalidResponses: number[] = [];
      const bitErrors: BitErrorComparison[] = [];
      let respondingCards = 0;
      for (const [index, { status, bitErrors: counter }] of cards) {
        if (status.outcome === 'timeout') missingCards.push(index);
        else if (status.outcome === 'negative-ack') negativeAcks.push(index);
        else if (status.outcome === 'invalid-response') invalidResponses.push(index);
        else {
          respondingCards++;
          if (counter?.outcome === 'ok')
            bitErrors.push(compareErrors(index, counter.value, counters.get(`${port}:${index}`)));
        }
      }
      const firstMissing = missingCards[0];
      const timedOutTail =
        sender.controller.outcome === 'ok' &&
        firstMissing > 0 &&
        cards.every(
          ([index, card], i) =>
            index === i && card.status.outcome === (i < firstMissing ? 'ok' : 'timeout'),
        );
      return {
        sender: sender.sender,
        port,
        expectedCards: cards.length,
        respondingCards,
        ...(counts.has(port) ? { reportedCount: counts.get(port) } : {}),
        missingCards,
        negativeAcks,
        invalidResponses,
        bitErrors,
        ...(timedOutTail ? { suspectedBreak: { after: firstMissing - 1, firstMissing } } : {}),
      };
    });
}

/**
 * Summarize an existing report without device I/O or mutation. Pass an earlier report from
 * the same connection and wiring to compare successful Ethernet counts by address and sender
 * model. The link hypothesis is a library heuristic, independent of the sender count table.
 * @see NovaLCT 5.9.4, Nova.Equipment.Protocol.TGProtocol.dll — TGProtocolParser.ParseBitErrorRateData
 */
export function analyzeScreenDiagnostics(
  report: ScreenDiagnosticsReport,
  previous?: ScreenDiagnosticsReport,
): ScreenDiagnosticsSummary {
  const earlier = new Map(previous?.senders.map((sender) => [sender.sender, sender]));
  const ports = report.senders.flatMap((sender) =>
    analyzeSender(sender, earlier.get(sender.sender)),
  );
  const total = (count: (port: PortDiagnostics) => number) =>
    ports.reduce((sum, port) => sum + count(port), 0);
  return {
    senders: report.senders.length,
    respondingSenders: report.senders.filter((sender) => sender.controller.outcome === 'ok').length,
    expectedCards: total((port) => port.expectedCards),
    respondingCards: total((port) => port.respondingCards),
    timeouts: total((port) => port.missingCards.length),
    negativeAcks: total((port) => port.negativeAcks.length),
    invalidResponses: total((port) => port.invalidResponses.length),
    cardsWithNewErrors: total(
      (port) => port.bitErrors.filter((counter) => counter.change === 'increased').length,
    ),
    ports,
  };
}
