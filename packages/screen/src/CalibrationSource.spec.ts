import { IO, TimeoutError, type Request } from '@novastar/codec';

import { readCalibrationSource } from './CalibrationSource';
import type { SessionAPI } from './Session';

const target = { sender: 2, port: 3, receivingCard: 257 };

function transport(bytes: number[]) {
  const send = jest.fn(async (_request: Request) => ({ data: Buffer.from(bytes) }));
  const session = { connection: { send } } as unknown as SessionAPI;
  return { session, send };
}

describe('readCalibrationSource', () => {
  it.each([
    [0x00, 'receiving-card-flash'],
    [0x01, 'module-flash'],
    [0xff, 'unknown'],
    [0x02, 'unknown'],
  ])('reads one addressed coefficient source byte (%i)', async (raw, source) => {
    const { session, send } = transport([raw]);
    await expect(readCalibrationSource(session, target)).resolves.toEqual({ source, raw });
    expect(send).toHaveBeenCalledTimes(1);
    expect(send).toHaveBeenCalledWith(
      expect.objectContaining({
        io: IO.Read,
        deviceType: 1,
        destination: 2,
        port: 3,
        rcvIndex: 257,
        address: 0x02000052,
        length: 1,
      }),
    );
  });

  it.each([[], [0, 1]].map((bytes) => ({ bytes })))(
    'rejects malformed length for $bytes',
    async ({ bytes }) => {
      const { session } = transport(bytes);
      await expect(readCalibrationSource(session, target)).rejects.toThrow(
        `Invalid calibration source reply length: expected 1, received ${bytes.length}`,
      );
    },
  );

  it.each([{ sender: 255 }, { port: 255 }, { receivingCard: 65535 }, { receivingCard: -1 }])(
    'rejects invalid target %o before I/O',
    async (override) => {
      const { session, send } = transport([0]);
      await expect(readCalibrationSource(session, { ...target, ...override })).rejects.toThrow(
        RangeError,
      );
      expect(send).not.toHaveBeenCalled();
    },
  );

  it('propagates a timeout instead of reporting an unknown source', async () => {
    const { session, send } = transport([0]);
    send.mockImplementationOnce(async (request) => {
      throw new TimeoutError(request);
    });
    await expect(readCalibrationSource(session, target)).rejects.toThrow(TimeoutError);
  });
});
