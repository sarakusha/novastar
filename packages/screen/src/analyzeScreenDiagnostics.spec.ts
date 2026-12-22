// cspell:ignore Acks
import { ErrorType } from '@novastar/codec';
import { analyzeScreenDiagnostics } from './analyzeScreenDiagnostics';
import type {
  ReceivingCardDiagnostic,
  ScreenDiagnosticsReport,
  SenderDiagnostic,
} from './ScreenDiagnostics';
import { HWStatus } from './HWStatus';

const status = { outcome: 'ok', value: new HWStatus(Buffer.alloc(82)).toJSON() } as const;
const timeout = { outcome: 'timeout' } as const;
function card(
  receivingCard: number,
  probe: ReceivingCardDiagnostic['status'] = status,
  port = 0,
  count?: number,
): ReceivingCardDiagnostic {
  return {
    target: { sender: 0, port, receivingCard },
    status: probe,
    ...(count === undefined ? {} : { bitErrors: { outcome: 'ok', value: count } }),
  };
}
function scan(receivingCards: ReceivingCardDiagnostic[], modelId = 1): ScreenDiagnosticsReport {
  return {
    senders: [{ sender: 0, controller: { outcome: 'ok', value: { modelId } }, receivingCards }],
  };
}

it('groups exact addresses and distinguishes missing cards, command errors and invalid data', () => {
  const report = scan([
    card(3, timeout),
    card(0),
    card(2, timeout),
    card(1),
    card(1),
    card(1, { outcome: 'negative-ack', ack: ErrorType.UnknownCommand }, 1),
    card(0, { outcome: 'invalid-response', expectedBytes: 82, actualBytes: 1 }, 1),
  ]);
  const before = JSON.stringify(report);
  const summary = analyzeScreenDiagnostics(report);
  expect(JSON.stringify(report)).toBe(before);
  expect(summary).toEqual({
    senders: 1,
    respondingSenders: 1,
    expectedCards: 6,
    respondingCards: 2,
    timeouts: 2,
    negativeAcks: 1,
    invalidResponses: 1,
    cardsWithNewErrors: 0,
    ports: [
      {
        sender: 0,
        port: 0,
        expectedCards: 4,
        respondingCards: 2,
        missingCards: [2, 3],
        negativeAcks: [],
        invalidResponses: [],
        bitErrors: [],
        suspectedBreak: { after: 1, firstMissing: 2 },
      },
      {
        sender: 0,
        port: 1,
        expectedCards: 2,
        respondingCards: 0,
        missingCards: [],
        negativeAcks: [1],
        invalidResponses: [0],
        bitErrors: [],
      },
    ],
  });
});

it.each([
  [card(0), card(2, timeout)],
  [card(0), card(1, timeout), card(2)],
  [card(0, timeout), card(1, timeout)],
  [card(0), card(1, { outcome: 'negative-ack', ack: ErrorType.UnknownCommand }), card(2, timeout)],
  [card(1), card(2, timeout)],
  [card(0), card(1)],
])(
  'does not infer a link break from sparse, isolated, absent or inconclusive replies',
  (...cards) => {
    expect(analyzeScreenDiagnostics(scan(cards)).ports[0]).not.toHaveProperty('suspectedBreak');
  },
);

it('keeps sender counts separate and suppresses link guesses if the sender probe failed', () => {
  const sender: SenderDiagnostic = {
    sender: 0,
    controller: timeout,
    receivingCards: [card(0), card(1, timeout)],
    receiverCounts: {
      mode: 'read',
      status: {
        outcome: 'ok',
        value: [
          { port: 0, count: 8 },
          { port: 2, count: 7 },
        ],
      },
    },
  };
  const summary = analyzeScreenDiagnostics({ senders: [sender] });
  expect(summary.respondingSenders).toBe(0);
  expect(summary.expectedCards).toBe(2);
  expect(summary.ports).toMatchObject([
    { port: 0, reportedCount: 8, missingCards: [1] },
    { port: 2, reportedCount: 7, expectedCards: 0, missingCards: [] },
  ]);
  expect(summary.ports[0]).not.toHaveProperty('suspectedBreak');
});

it('uses only valid counter pairs and distinguishes growth, historic errors, reset and saturation', () => {
  const values = (counts: number[]) => counts.map((count, i) => card(i, status, 0, count));
  const previous = scan([...values([4, 8, 7, 65535]), card(4, status, 1, 1)]);
  const current = scan([
    ...values([9, 8, 0, 65535, 6]),
    { ...card(5), bitErrors: { outcome: 'unavailable', marker: 255 } },
  ]);
  const summary = analyzeScreenDiagnostics(current, previous);
  expect(summary.cardsWithNewErrors).toBe(1);
  expect(summary.ports[0].bitErrors).toEqual([
    { receivingCard: 0, previous: 4, current: 9, change: 'increased', delta: 5 },
    { receivingCard: 1, previous: 8, current: 8, change: 'unchanged', delta: 0 },
    { receivingCard: 2, previous: 7, current: 0, change: 'decreased' },
    { receivingCard: 3, previous: 65535, current: 65535, change: 'saturated' },
    { receivingCard: 4, current: 6, change: 'baseline' },
  ]);
  expect(analyzeScreenDiagnostics(current, scan(values([1]), 2)).cardsWithNewErrors).toBe(0);
});

it('does not compare different sender addresses on the same port', () => {
  const previous = scan([card(0, status, 0, 1)]);
  const current = {
    senders: [
      {
        ...previous.senders[0],
        sender: 1,
        receivingCards: [
          { ...card(0, status, 0, 4), target: { sender: 1, port: 0, receivingCard: 0 } },
        ],
      },
    ],
  };
  expect(analyzeScreenDiagnostics(current, previous).ports[0].bitErrors).toEqual([
    { receivingCard: 0, current: 4, change: 'baseline' },
  ]);
});
