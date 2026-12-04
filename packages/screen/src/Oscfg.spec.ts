// cspell:ignore oscfg preflights readback Redus scrgxmap selfloader Sucess
import { readFileSync } from 'node:fs';
import path from 'node:path';

import { IO, type Request } from '@novastar/codec';
import { ComplexLEDDisplayInfo } from '@novastar/native/ComplexLEDDisplayInfo';
import { ScanBoardRegionInfo } from '@novastar/native/ScanBoardRegionInfo';
import { makeStruct } from '@novastar/native/common';
import AddressMapping from '@novastar/native/AddressMapping';
import AddressMappingScanner from '@novastar/native/AddressMappingScanner';
import { NSCardTypeEnum } from '@novastar/native/NSCardType';
import Zip from 'adm-zip';

import type { DeviceInfo } from './DeviceInfo';
import {
  exportOscfg,
  type OscfgController,
  preflightOscfgRestore,
  restoreOscfg,
  withOscfgAccess,
} from './Oscfg';
import { decodeOscfg, encodeOscfg, type OscfgConfig } from './OscfgFile';
import * as readback from './RcfgxReader';
import { loadReceivingCardConfig, ReceivingCardConfig } from './ReceivingCardConfig';
import type { SessionAPI } from './Session';
import { loadScreenConfig } from './screenConfigFile';

const fixture = (...files: string[]) => path.resolve(__dirname, '../../../cfg', ...files);
const screenBytes = readFileSync(fixture('test.scr'));
const rccbFile = fixture('Q8_ICND2153_40x40.rcfgx');
const card0 = { sender: 0, port: 0, receivingCard: 0 };
const card2 = { sender: 0, port: 0, receivingCard: 2 };
const failedCard = { sender: 0, port: 0, receivingCard: 3 };
const filename = '0_0_0.rcfgx';
const model = NSCardTypeEnum.Sender;

function configuration(): OscfgConfig {
  return {
    screen: loadScreenConfig(fixture('test.scr')),
    sender: { senderType: NSCardTypeEnum[model], connectionName: 'COM4', redundancy: [] },
    version: { ScanBDRemark: 'Test & test' },
    receivingCards: [
      { filename, targets: [card0, card2], config: loadReceivingCardConfig(rccbFile) },
    ],
    readFailures: [failedCard],
    serialNumber: 'fixture',
    extraFiles: new Map([['monitor/device.txt', Buffer.from('keep')]]),
  };
}

function replyData(request: Request): Buffer {
  if (request.address !== AddressMappingScanner.Scanner_ParamAddr) return Buffer.alloc(64);
  const data = Buffer.alloc(512);
  data[12] = 81;
  return data;
}

function transport() {
  const send = jest.fn(async (request: Request) => ({ data: replyData(request) }));
  const session = { connection: { send } } as unknown as SessionAPI;
  const persistTopology = jest.fn(async () => {});
  const prepareTopologyPersistence = jest.fn(async () => persistTopology);
  const controller: OscfgController = {
    session,
    devices: [{ model, portCount: 4, maxPackageSize: 256 } as DeviceInfo],
    reduList: [],
    readTopology: jest.fn(async () => configuration().screen!),
    prepareTopologyPersistence,
  };
  return { send, controller, persistTopology, prepareTopologyPersistence };
}

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

describe('NovaLCT OSCFG files', () => {
  it('uses the vendor paths and XML dictionary structure and retains auxiliary data', () => {
    const encoded = encodeOscfg(configuration());
    const zip = new Zip(encoded);
    expect(zip.getEntries().map(({ entryName }) => entryName)).toEqual([
      'backup/screen.scr',
      'backup/sender.cfg',
      'backup/version.cfg',
      `backup/${filename}`,
      'backup/scrgxmap.map',
      'monitor/device.txt',
      'fileinfo.json',
      'checklist.json',
    ]);
    expect(zip.readFile('backup/screen.scr')).toEqual(screenBytes);
    expect(zip.readAsText('backup/scrgxmap.map')).toContain('<ArrayOfScanBoardPosition xmlns:xsi=');
    expect(zip.readAsText('backup/scrgxmap.map')).toContain(`<string>${filename}</string>`);
    const decoded = decodeOscfg(encoded);
    expect(decoded.sender).toEqual(configuration().sender);
    expect(decoded.version).toEqual(configuration().version);
    expect(decoded.receivingCards.map(({ filename: name, targets }) => [name, targets])).toEqual([
      [filename, [card0, card2]],
    ]);
    expect(decoded.receivingCards[0].config.encode()).toEqual(readFileSync(rccbFile));
    expect(decoded.readFailures).toEqual([failedCard]);
    expect(decoded.serialNumber).toBe('fixture');
    expect(new Zip(encodeOscfg(decoded)).readAsText('monitor/device.txt')).toBe('keep');
  });

  it('loads the vendor XML layout for single-element lists and one-based redundancy', () => {
    const zip = new Zip();
    zip.addFile('backup\\screen.scr', screenBytes);
    zip.addFile(
      'backup\\sender.cfg',
      Buffer.from(`<?xml version="1.0" encoding="utf-8"?>
<SenderSaveConfig xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <Redus><SenderRedundancyInfo><MasterSenderIndex>1</MasterSenderIndex><MasterPortIndex>2</MasterPortIndex><SlaveSenderIndex>2</SlaveSenderIndex><SlavePortIndex>3</SlavePortIndex></SenderRedundancyInfo></Redus>
  <SelectCOM>COM8</SelectCOM><SenderType>Sender</SenderType>
</SenderSaveConfig>`),
    );
    zip.addFile(
      'backup/scrgxmap.map',
      Buffer.from(`<?xml version="1.0" encoding="utf-8"?>
<DirScannerPropertyGroup xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <ReadFail />
  <SucessScanMarkMap><item><key><string>${filename}</string></key><value><ArrayOfScanBoardPosition xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <ScanBoardPosition><SenderIndex>0</SenderIndex><PortIndex>0</PortIndex><ScanBdIndex>2</ScanBdIndex></ScanBoardPosition>
  </ArrayOfScanBoardPosition></value></item></SucessScanMarkMap>
</DirScannerPropertyGroup>`),
    );
    zip.addFile(`backup/${filename}`, readFileSync(rccbFile));
    const config = decodeOscfg(zip.toBuffer());
    expect(config.sender).toEqual({
      senderType: 'Sender',
      connectionName: 'COM8',
      redundancy: [
        { MasterSenderIndex: 1, MasterPortIndex: 2, SlaveSenderIndex: 2, SlavePortIndex: 3 },
      ],
    });
    expect(config.receivingCards[0].targets).toEqual([card2]);
  });

  it('rejects duplicate targets, missing mapped files and ambiguous ZIP names', () => {
    const config = configuration();
    expect(() => encodeOscfg({ ...config, readFailures: [card0] })).toThrow(
      'Duplicate card address',
    );
    const zip = new Zip(encodeOscfg(config));
    zip.deleteFile(`backup/${filename}`);
    expect(() => decodeOscfg(zip.toBuffer())).toThrow('Missing mapped RCFGX');
    zip.addFile('BACKUP/SCREEN.SCR', screenBytes);
    expect(() => decodeOscfg(zip.toBuffer())).toThrow('Duplicate OSCFG entry');
  });
});

describe('live OSCFG operations', () => {
  it('takes readback per selected card, groups matching data and records failures without writes', async () => {
    const { send, controller } = transport();
    const cardConfig = configuration().receivingCards[0].config;
    jest
      .spyOn(readback, 'readReceivingCardConfig')
      .mockResolvedValueOnce(cardConfig as readback.ReceivingCardReadback)
      .mockResolvedValueOnce(cardConfig as readback.ReceivingCardReadback)
      .mockRejectedValueOnce(new Error('timeout'));
    const model = await exportOscfg(controller, { receivingCards: [card0, card2, failedCard] });
    expect(readback.readReceivingCardConfig).toHaveBeenNthCalledWith(2, controller.session, card2);
    expect(model.receivingCards).toEqual([
      { filename, targets: [card0, card2], config: cardConfig },
    ]);
    expect(model.readFailures).toEqual([failedCard]);
    expect(model.readErrors).toEqual([{ target: failedCard, cause: new Error('timeout') }]);
    expect(send).not.toHaveBeenCalled();
  });

  it('preflights only the selected mapped address and never writes', async () => {
    const { send, controller } = transport();
    const plan = await preflightOscfgRestore(controller, configuration(), {
      receivingCards: { filenames: [filename], targets: [card2] },
    });
    expect(plan).toEqual({
      topology: false,
      receivingCards: [{ filename, targets: [card2] }],
      persistTopology: false,
      persistReceivingCards: false,
    });
    expect(send).toHaveBeenCalledTimes(2);
    expect(send.mock.calls[0][0]).toMatchObject({
      address: 0x02000220,
      destination: 0,
      port: 0,
      rcvIndex: 2,
      io: IO.Read,
    });
  });

  it('validates every selected card before writes and rejects NCP-only cards', async () => {
    const { send, controller } = transport();
    const capabilities = Buffer.alloc(64);
    capabilities[14] = 0x10;
    send.mockImplementation(async (request) => ({
      data:
        request.address === AddressMapping.ScannerFunctionTableAddr && request.rcvIndex === 2
          ? capabilities
          : replyData(request),
    }));
    await expect(
      restoreOscfg(controller, configuration(), { receivingCards: { filenames: [filename] } }),
    ).rejects.toThrow('NCP-only');
    expect(send.mock.calls.map(([request]) => request.io)).toEqual([IO.Read, IO.Read, IO.Read]);
  });

  it('rejects absent targets, XML-only members and partial all-card restores before I/O', async () => {
    const { send, controller } = transport();
    const config = configuration();
    await expect(
      restoreOscfg(controller, config, { receivingCards: { targets: [failedCard] } }),
    ).rejects.toThrow('No selected receiving-card configuration');
    await expect(restoreOscfg(controller, config, { receivingCards: true })).rejects.toThrow(
      'read failures',
    );
    const [group] = config.receivingCards;
    const xmlOnly = ReceivingCardConfig.fromProperty(group.config.property);
    await expect(
      restoreOscfg(
        controller,
        { ...config, receivingCards: [{ ...group, config: xmlOnly }] },
        {
          receivingCards: { targets: [card0] },
        },
      ),
    ).rejects.toThrow('does not contain sendable');
    expect(send).not.toHaveBeenCalled();
  });

  it.each([false, true])(
    'restores only the selected card with explicit SPI persistence = %p',
    async (persist) => {
      const { send, controller, persistTopology } = transport();
      const restoring = restoreOscfg(controller, configuration(), {
        receivingCards: { targets: [card2] },
        persist: { receivingCards: persist },
      });
      await jest.runAllTimersAsync();
      await restoring;
      const requests = send.mock.calls.map(([request]) => request);
      expect(requests.slice(0, 2).map(({ io }) => io)).toEqual([IO.Read, IO.Read]);
      expect(
        requests
          .slice(2)
          .every(
            ({ destination, port, rcvIndex, io }) =>
              destination === 0 && port === 0 && rcvIndex === 2 && io === IO.Write,
          ),
      ).toBe(true);
      expect(
        requests.some(({ address }) => address === AddressMapping.ParameterStore2SpiFlashAddr),
      ).toBe(persist);
      expect(persistTopology).not.toHaveBeenCalled();
    },
  );

  it('rejects a driver mismatch before active writes', async () => {
    const { send, controller } = transport();
    send.mockImplementation(async (request) => {
      const data = replyData(request);
      if (request.address === AddressMappingScanner.Scanner_ParamAddr) data[12] = 1;
      return { data };
    });
    await expect(
      restoreOscfg(controller, configuration(), {
        receivingCards: { targets: [card2] },
      }),
    ).rejects.toThrow('Receiving-card driver mismatch');
    expect(send.mock.calls.map(([request]) => request.io)).toEqual([IO.Read, IO.Read]);
  });

  it('snapshots selected targets and linked configurations before acquiring controller access', async () => {
    const { send, controller } = transport();
    let release!: () => void;
    const queued = new Promise<void>((resolve) => {
      release = resolve;
    });
    const scoped = { ...controller };
    controller[withOscfgAccess] = async (operation) => {
      await queued;
      return operation(scoped);
    };
    const target = { ...card2 };
    const config = configuration();
    const result = preflightOscfgRestore(controller, config, {
      receivingCards: { targets: [target] },
    });
    target.receivingCard = 300;
    config.receivingCards[0].config.property.Brightness = 77;
    release();
    await expect(result).resolves.toMatchObject({ receivingCards: [{ targets: [card2] }] });
    expect(send.mock.calls.every(([request]) => request.rcvIndex === 2)).toBe(true);
  });

  it('restores topology alone and persists software space after successful preflight and active writes', async () => {
    const { send, controller, persistTopology, prepareTopologyPersistence } = transport();
    const onTopologyApplied = jest.fn();
    controller.onTopologyApplied = onTopologyApplied;
    const config = configuration();
    config.screen!.screens = [
      makeStruct(ComplexLEDDisplayInfo, {
        Type: 2,
        ScanBoardRegionInfoList: [
          makeStruct(ScanBoardRegionInfo, {
            SenderIndex: 0,
            PortIndex: 0,
            ConnectIndex: 0,
            X: 0,
            Y: 0,
            Width: 32,
            Height: 32,
          }),
        ],
      }),
    ];
    const restoring = restoreOscfg(controller, config, {
      topology: true,
      persist: { topology: true },
    });
    await jest.runAllTimersAsync();
    await restoring;
    expect(send.mock.calls.length).toBeGreaterThan(0);
    expect(send.mock.calls.every(([request]) => request.io === IO.Write)).toBe(true);
    expect(persistTopology).toHaveBeenCalledTimes(1);
    expect(onTopologyApplied).toHaveBeenCalledWith(config.screen);
    expect(onTopologyApplied.mock.invocationCallOrder[0]).toBeGreaterThan(
      send.mock.invocationCallOrder.at(-1)!,
    );
    expect(onTopologyApplied.mock.invocationCallOrder[0]).toBeLessThan(
      persistTopology.mock.invocationCallOrder[0],
    );
    expect(prepareTopologyPersistence.mock.invocationCallOrder[0]).toBeLessThan(
      send.mock.invocationCallOrder[0],
    );
    expect(persistTopology.mock.invocationCallOrder[0]).toBeGreaterThan(
      send.mock.invocationCallOrder.at(-1)!,
    );
  });

  it('rejects topology persistence before writes on a wrapper without software-space preflight', async () => {
    const { send, controller } = transport();
    controller.prepareTopologyPersistence = undefined;
    await expect(
      restoreOscfg(controller, configuration(), { topology: true, persist: { topology: true } }),
    ).rejects.toThrow('requires a controller with software-space preflight');
    expect(send).not.toHaveBeenCalled();
  });

  it('validates original geometry without truncating it through SCR encoding', async () => {
    const { send, controller } = transport();
    const config = configuration();
    config.screen!.screens = [
      makeStruct(ComplexLEDDisplayInfo, {
        Type: 2,
        ScanBoardRegionInfoList: [
          makeStruct(ScanBoardRegionInfo, {
            SenderIndex: 0,
            PortIndex: 0,
            ConnectIndex: 0,
            X: 0,
            Y: 0,
            Width: 32,
            Height: 32,
          }),
        ],
      }),
    ];
    const screen = config.screen!.screens[0];
    if (!('ScanBoardRegionInfoList' in screen)) throw new Error('Invalid test configuration');
    screen.ScanBoardRegionInfoList[0].Width =
      65_568 as (typeof screen.ScanBoardRegionInfoList)[number]['Width'];
    await expect(preflightOscfgRestore(controller, config, { topology: true })).rejects.toThrow(
      'Invalid topology cabinet width',
    );
    expect(send).not.toHaveBeenCalled();
  });

  it('blocks explicit sender reconfiguration and mismatched sender models before device I/O', async () => {
    const { send, controller } = transport();
    const config = configuration();
    await expect(
      restoreOscfg(controller, config, { sender: true, topology: true }),
    ).rejects.toThrow('sender redundancy restore is unsupported');
    config.sender = { senderType: 'VX4S', redundancy: [] };
    await expect(restoreOscfg(controller, config, { topology: true })).rejects.toThrow(
      'sender model',
    );
    expect(send).not.toHaveBeenCalled();
  });
});
