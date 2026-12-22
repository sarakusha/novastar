// Manual integration test. The regular unit suite must never claim a physical USB interface.
const {
  ScreenConfigurator,
  saveReceivingCardConfig,
  saveScreenConfig,
} = require('@novastar/screen');
const { ChipTypeEnum } = require('@novastar/native/ChipType');
const { ScanTypeEnum } = require('@novastar/native/ScanType');
const { DecodeTypeEnum } = require('@novastar/native/DecodeType');
const { mkdirSync } = require('node:fs');
const { resolve } = require('node:path');

const manual =
  process.argv.includes('--runTestsByPath') &&
  process.argv.some((arg) => arg.endsWith('usb-diagnostics.spec.cjs'))
    ? test
    : test.skip;

manual(
  'MCTRL660 Pro USB diagnostics and backup (read only)',
  async () => {
    const { usb, discoverUsbDevices } = require('../../usb/dist/usb.cjs');
    const devices = await discoverUsbDevices({
      onError: (_, error) => console.error(error.message),
    });
    const matches = devices.filter((device) => device.model === 0x1107);
    expect(matches).toHaveLength(1);
    const target = { sender: 0, port: 0, receivingCard: 0 };
    const directory = resolve(__dirname, '../../../build/hardware', 'mctrl660pro-' + Date.now());
    try {
      const session = await usb.open(matches[0].path, { readOnly: true });
      const controller = new ScreenConfigurator(session);
      const mode = await controller.readReceivingCardTestMode(target);
      console.log('USB', matches[0], 'initial mode', mode);
      const layout = await controller.readTopology();
      mkdirSync(directory, { recursive: true });
      saveScreenConfig(resolve(directory, 'before.scr'), layout);
      const cabinets = layout.screens.flatMap((_, index) => controller.getScreenCabinets(index));
      console.log('layout', JSON.stringify(cabinets));
      const first = await controller.diagnoseScreen({
        bitErrors: true,
        receiverCounts: 'read',
        summary: true,
      });
      console.log(
        'summary',
        JSON.stringify(first.summary),
        'senders',
        first.senders.map((s) => s.controller),
      );
      const next = await controller.diagnoseScreen({
        bitErrors: true,
        receivingCards: [target],
        previous: first,
      });
      console.log('addressed repeat', JSON.stringify(next.summary));
      console.log('counter probe', next.senders[0].receivingCards[0].bitErrors);
      expect(next.senders[0].receivingCards[0].status.outcome).toBe('ok');
      const capture = await controller.readReceivingCardConfig(target);
      saveReceivingCardConfig(resolve(directory, 'before.rcfgx'), capture);
      const p = capture.observed;
      const m = p.StandardLedModuleProp;
      console.log('Active configuration', {
        directory,
        width: p.Width,
        height: p.Height,
        moduleCols: p.ModuleCols,
        moduleRows: p.ModuleRows,
        moduleWidth: m.ModulePixelCols,
        moduleHeight: m.ModulePixelRows,
        driver: ChipTypeEnum[m.DriverChipType],
        scan: ScanTypeEnum[m.ScanType],
        decoder: DecodeTypeEnum[m.DecType],
        groups: m.DataGroup,
        logical: p.LogicalDataGroupNum,
        physical: p.PhysicalDataGroupNum,
        brightness: p.Brightness,
        missing: capture.missingRegisters,
        echoed: capture.echoedRegisters,
      });
      expect(await controller.readReceivingCardTestMode(target)).toBe(mode);
      expect(next.summary.respondingCards).toBe(1);
    } finally {
      await usb.release();
    }
  },
  120000,
);
