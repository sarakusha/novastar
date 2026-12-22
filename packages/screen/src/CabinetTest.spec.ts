import { DeviceType, IO, type Packet, type Request, Session } from '@novastar/codec';
import { TestModeEnum as Mode } from '@novastar/native/TestMode';

import {
  identifyCabinet,
  readReceivingCardTestMode,
  runCabinetTest,
  setReceivingCardTestMode,
} from './CabinetTest';
import ScreenConfigurator from './ScreenConfigurator';
import type { SessionAPI } from './Session';

const target = { sender: 2, port: 4, receivingCard: 300 };
const next = { ...target, receivingCard: 301 };

function setup() {
  const values = new Map<number, Mode>([
    [300, Mode.Reserved2_Mode],
    [301, Mode.Blue_Mode],
  ]);
  const send = jest.fn(async (request: Request<boolean>): Promise<Packet> => {
    if (request.io === IO.Write) values.set(request.rcvIndex, request.data[0]);
    return { data: Buffer.from([values.get(request.rcvIndex)!]) } as Packet;
  });
  const session = new Session({ send } as unknown as SessionAPI['connection']);
  const controller = new ScreenConfigurator(session);
  const writes = () =>
    send.mock.calls.filter(([r]) => r.io === IO.Write).map(([r]) => [r.rcvIndex, r.data[0]]);
  return { controller, session, send, writes, values };
}

it('addresses one exact receiver and reads back the new mode without a broadcast', async () => {
  const { controller, send, writes } = setup();
  const selected = { ...target };
  const pending = controller.setReceivingCardTestMode(selected, Mode.White_Mode);
  selected.receivingCard++;
  await pending;
  expect(await controller.readReceivingCardTestMode(target)).toBe(Mode.White_Mode);
  expect(writes()).toEqual([[300, 5]]);
  expect(send.mock.calls.map(([r]) => r.io)).toEqual([IO.Write, IO.Read, IO.Read]);
  for (const [request] of send.mock.calls) {
    expect(request).toMatchObject({
      destination: 2,
      port: 4,
      rcvIndex: 300,
      deviceType: DeviceType.ReceivingCard,
      address: 0x0200_0101,
      length: 1,
    });
    expect(request.broadcast).toBeFalsy();
  }
});

it('checks the entire selection, modes, timing and cancellation before I/O', async () => {
  const { session, send, controller } = setup();
  for (const invalid of [
    { sender: 255 },
    { port: 255 },
    { receivingCard: 65535 },
    { receivingCard: -1 },
    { port: 0.5 },
  ]) {
    const bad = { ...target, ...invalid };
    await expect(runCabinetTest(session, [target, bad])).rejects.toThrow(RangeError);
    await expect(readReceivingCardTestMode(session, bad)).rejects.toThrow(RangeError);
    await expect(setReceivingCardTestMode(session, bad, Mode.Green_Mode)).rejects.toThrow(
      RangeError,
    );
  }
  await expect(controller.runCabinetTest([])).rejects.toThrow(RangeError);
  await expect(controller.runCabinetTest([target], { modes: [] })).rejects.toThrow(RangeError);
  await expect(
    controller.runCabinetTest([target], { modes: [Mode.Red_Mode, Mode.OEFreeze as never] }),
  ).rejects.toThrow(RangeError);
  await expect(controller.identifyCabinet(target, { durationMs: 0 })).rejects.toThrow(RangeError);
  await expect(controller.setReceivingCardTestMode(target, 12 as Mode)).rejects.toThrow(RangeError);
  await expect(
    controller.identifyCabinet(target, { signal: AbortSignal.abort() }),
  ).rejects.toMatchObject({ name: 'AbortError' });
  expect(send).not.toHaveBeenCalled();
});

it.each([[], [2, 0], [12], [Mode.ParaFreeze]].map((data) => ({ data })))(
  'does not modify an invalid or special baseline $data',
  async ({ data }) => {
    const { session, send, writes } = setup();
    send.mockResolvedValueOnce({ data: Buffer.from(data) } as Packet);
    await expect(identifyCabinet(session, target)).rejects.toThrow();
    expect(writes()).toEqual([]);
  },
);

it('snapshots options, visits cards sequentially and restores each exact baseline', async () => {
  const { controller, writes } = setup();
  const targets = [{ ...target }, { ...next }];
  const modes = [Mode.Red_Mode, Mode.Green_Mode] as const;
  const options = { modes: [...modes], durationMs: 1, onStep: jest.fn() };
  const pending = controller.runCabinetTest(targets, options);
  targets[0].port++;
  options.modes.pop();
  await pending;
  expect(writes()).toEqual([
    [300, 2],
    [300, 3],
    [300, 1],
    [301, 2],
    [301, 3],
    [301, 4],
  ]);
  expect(options.onStep.mock.calls.map(([step]) => step)).toEqual(
    [target, next].flatMap((card, targetIndex) =>
      modes.map((mode, modeIndex) => ({ target: card, mode, targetIndex, modeIndex })),
    ),
  );
});

it('detects an early return to normal during a hold and stops before the next pattern', async () => {
  const { controller, values, writes } = setup();
  await expect(
    controller.runCabinetTest([target, next], {
      durationMs: 1,
      onStep: () => {
        values.set(300, Mode.Reserved2_Mode);
      },
    }),
  ).rejects.toThrow('Test mode mismatch at 2/4/300: expected 2, got 1');
  expect(writes()).toEqual([
    [300, 2],
    [300, 1],
  ]);
  expect(await controller.readReceivingCardTestMode(target)).toBe(Mode.Reserved2_Mode);
});

it('aborts during the hold, restores before queued operations, and skips later cards', async () => {
  const { controller, writes } = setup();
  const abort = new AbortController();
  const pending = controller.runCabinetTest([target, next], {
    durationMs: 30000,
    signal: abort.signal,
    onStep: () => {
      setImmediate(() => abort.abort());
    },
  });
  const read = controller.readReceivingCardTestMode(target);
  await expect(pending).rejects.toMatchObject({ name: 'AbortError' });
  await expect(read).resolves.toBe(Mode.Reserved2_Mode);
  expect(writes()).toEqual([
    [300, 2],
    [300, 1],
  ]);
});

it('restores on callback failure and does not interleave port-wide writes', async () => {
  const { controller, session, writes } = setup();
  const group = jest.fn(async () => 0);
  Object.assign(session, { trySetSelfTestMode: group });
  const pending = controller.identifyCabinet(target, {
    onStep: () => {
      expect(group).not.toHaveBeenCalled();
      throw new Error('step failed');
    },
  });
  const legacy = controller.WriteDisplayMode(Mode.Green_Mode);
  await expect(pending).rejects.toThrow('step failed');
  await legacy;
  expect(writes()).toEqual([
    [300, 2],
    [300, 1],
  ]);
  expect(group).toHaveBeenCalledWith(255, 255, 65535, 3);
});

it.each(['timeout', 'negative ACK', 'mismatch'])(
  'attempts restoration on %s and stops the sequence',
  async (failure) => {
    const { controller, send, writes } = setup();
    send.mockResolvedValueOnce({ data: Buffer.from([1]) } as Packet);
    if (failure === 'mismatch') send.mockResolvedValueOnce({} as Packet);
    else send.mockRejectedValueOnce(new Error(failure));
    await expect(controller.runCabinetTest([target, next])).rejects.toThrow(failure);
    expect(writes()).toEqual([
      [300, 2],
      [300, 1],
    ]);
  },
);

it('reports both the original failure and a failed restoration with the exact address', async () => {
  const { controller, send, writes } = setup();
  const initial = new Error('step failed');
  const restore = new Error('disconnected');
  const pending = controller.runCabinetTest([target, next], {
    onStep: () => {
      send.mockRejectedValueOnce(restore);
      throw initial;
    },
  });
  await expect(pending).rejects.toMatchObject({
    name: 'AggregateError',
    errors: [initial, restore],
    message: expect.stringMatching(/mode 1 at 2\/4\/300/),
  });
  expect(writes()).toEqual([
    [300, 2],
    [300, 1],
  ]);
});
