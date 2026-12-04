import { ErrorType, Request } from '@novastar/codec';
import { NSCardTypeEnum } from '@novastar/native/NSCardType';

import type { SessionAPI } from './Session';
import enumerateDevices from './enumerator';

describe('sender enumeration', () => {
  it('reads the payload limit and name from each addressed sender', async () => {
    const model = Buffer.alloc(2);
    model.writeUInt16LE(NSCardTypeEnum.Controller);
    const trySend = jest.fn(async ({ address, destination }: Request) => {
      let data: Buffer;
      if (address === 6) data = Buffer.from([0xa8]);
      else if (address === 7) {
        data = Buffer.alloc(2);
        data.writeUInt16LE(destination === 0 ? 512 : 2048);
      } else if (address === 0x1400_0000) {
        data = Buffer.alloc(88);
        const name = Buffer.from(`Panel ${destination}`);
        data[0] = 0xa8;
        data[17] = name.length;
        name.copy(data, 18);
      } else throw new Error(`Unexpected enumeration address ${address}`);
      return { data, ack: ErrorType.Succeeded };
    });
    const port = {
      pushTimeout: jest.fn(),
      popTimeout: jest.fn(),
      SetSortOrder: jest.fn(),
      tryReadControllerModelId: jest.fn(async (index: number) =>
        index < 2 ? { data: model, ack: ErrorType.Succeeded } : null,
      ),
      ReadControllerSnHigh: jest.fn().mockResolvedValue(Buffer.alloc(8)),
      ReadCompanyID: jest.fn().mockResolvedValue(0),
      ReadAudioControl: jest.fn().mockResolvedValue(0),
      ReadDviSelect: jest.fn().mockResolvedValue(0),
      ReadHDEnable: jest.fn().mockResolvedValue(0),
      ReadDviMode: jest.fn().mockResolvedValue(0),
      connection: { trySend },
    };
    const devices = await enumerateDevices(port as unknown as SessionAPI);
    expect(devices.map(({ name, maxPackageSize }) => [name, maxPackageSize])).toEqual([
      ['Panel 0', 512],
      ['Panel 1', 2048],
    ]);
    expect(trySend.mock.calls.map(([r]) => [r.destination, r.address, r.length])).toEqual([
      [0, 6, 1],
      [0, 7, 2],
      [0, 0x1400_0000, 88],
      [1, 6, 1],
      [1, 7, 2],
      [1, 0x1400_0000, 88],
    ]);
  });
});
