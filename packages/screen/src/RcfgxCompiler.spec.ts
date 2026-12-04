import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';

import Zip from 'adm-zip';

import {
  compileReceivingCardConfig,
  decodeReceivingCardConfig,
  getReceivingCardParameters,
} from './ReceivingCardConfig';
import { editScannerBinData, encodeScannerBinData } from './ScannerBinData';

const archive = new Zip(path.resolve(__dirname, '../../../cfg/Q8_ICND2153_40x40.rcfgx'));
const xml = archive
  .getEntries()
  .find((entry) => entry.entryName.endsWith('.xml'))!
  .getData();
// NovaLCT 5.9.4 loaded the Q8 model through CustomTransform.LoadScanProFileBySuffix, then ran
// ScannerPropertyWriterNew.SendParametersToAllScanBd and ScannerRcfgxDataSaver.GetScannerBinData.
// The two expected hashes are full, independent vendor compilations of the edited model.
const vendor = readFileSync(path.resolve(__dirname, '../tests/fixtures/icn2053-original.bin'));
const hash = (data: Buffer) => createHash('sha256').update(data).digest('hex');
const originalHash = 'd7708159e20aea60c540ba7e4367664fa6a321ba9002fad9d0d9ffe7b04d2ec6';
const editedHash = '7b526c3ba491e6195be5cfc753332fb6e6781d9f1defcdd5485146325c92aa5f';
const driverBrightHash = '3a03f7f872cf8fa578dc7be60f0a2b12eeeee176fd2682b66b39b655287c8f96';

function pair(binary: Buffer = vendor, source: Buffer = xml) {
  const zip = new Zip({ noSort: true });
  zip.addFile('nested/cabinet.xml', source);
  zip.addFile('nested/cabinet.bin', binary);
  zip.addFile('operator.txt', Buffer.from('cabinet 3'));
  return decodeReceivingCardConfig(zip.toBuffer());
}

const five = { Brightness: 42, RedBright: 0, GreenBright: 37, BlueBright: 128, VRedBright: 254 };

describe('ICN2053 RCFGX compilation', () => {
  it('matches the complete independently regenerated vendor BINs through every normal entry point', () => {
    const config = pair();
    expect(hash(config.binary!)).toBe(originalHash);
    const original = config.encode();
    expect(config.compile().encode()).toEqual(original);
    Object.assign(config.property, five);
    expect(hash(config.binary!)).toBe(editedHash);
    const saved = decodeReceivingCardConfig(config.encode());
    expect(hash(saved.binary!)).toBe(editedHash);
    expect(saved.property).toMatchObject(five);
    expect(new Zip(saved.encode()).readAsText('operator.txt')).toBe('cabinet 3');
    const snapshot = compileReceivingCardConfig(config);
    config.property.Brightness = 11;
    const records = getReceivingCardParameters(snapshot);
    expect(records.find((r) => r.address === 0x02000000)?.data.subarray(1, 6)).toEqual(
      Buffer.from([42, 0, 37, 128, 254]),
    );
    expect(hash(snapshot.binary!)).toBe(editedHash);
    const driver = pair();
    driver.property.RealBrightnessOf2053 = 37;
    expect(hash(driver.binary!)).toBe(driverBrightHash);
    expect(decodeReceivingCardConfig(driver.encode()).property.RealBrightnessOf2053).toBe(37);
    driver.property.RealBrightnessOf2053 = 255;
    expect(hash(driver.binary!)).toBe(originalHash);
    expect(driver.encode()).toEqual(driver.compile().encode());
  });

  it('attaches a matching original RCCB to an XML-only archive, preserving its own entries', () => {
    const baseline = pair();
    const edited = pair();
    Object.assign(edited.property, five);
    const zip = new Zip(edited.encode({ discardBinary: true }));
    zip.deleteFile('nested/cabinet.bin');
    zip.updateFile('operator.txt', Buffer.from('cabinet 9'));
    const xmlOnly = decodeReceivingCardConfig(zip.toBuffer());
    expect(xmlOnly.binary).toBeUndefined();
    expect(() => xmlOnly.compile()).toThrow('unchanged paired baseline');
    const result = xmlOnly.compile(baseline);
    expect(hash(result.binary!)).toBe(editedHash);
    expect(result.property).toMatchObject(five);
    expect(new Zip(result.encode()).readAsText('operator.txt')).toBe('cabinet 9');
    expect(new Zip(result.encode()).readFile('nested/cabinet.xml')).toEqual(
      zip.readFile('nested/cabinet.xml'),
    );
    expect(xmlOnly.binary).toBeUndefined();
    expect(hash(baseline.binary!)).toBe(originalHash);
    baseline.property.Brightness = 37;
    expect(() => xmlOnly.compile(baseline)).toThrow('unchanged paired baseline');
  });

  it('checks original vendor XML, including opaque attributes and elements outside supported edits', () => {
    const withNote = (v: string) =>
      Buffer.from(
        xml
          .toString()
          .replace(
            '</ScanBoardProperty>',
            `<VendorExtension key="${v}"><Nested>2</Nested></VendorExtension></ScanBoardProperty>`,
          ),
      );
    const baseline = pair(vendor, withNote('A'));
    const xmlOnly = pair(Buffer.alloc(2), withNote('B'));
    expect(() => xmlOnly.compile(baseline)).toThrow('baseline source XML');
    const correct = pair(Buffer.alloc(2), withNote('A'));
    correct.property.RealBrightnessOf2053 = 37;
    expect(hash(correct.compile(baseline).binary!)).toBe(driverBrightHash);
    const otherWidth = Buffer.from(
      withNote('A').toString().replace('<Width>200</Width>', '<Width>201</Width>'),
    );
    expect(() => pair(Buffer.alloc(2), otherWidth).compile(baseline)).toThrow(
      'baseline source XML',
    );
    // Equal decoded brightness values cannot excuse unknown XML annotations attached to the field.
    const extra = Buffer.from(
      xml
        .toString()
        .replace('<Brightness>255</Brightness>', '<Brightness><!--vendor note-->255</Brightness>'),
    );
    expect(() => pair(Buffer.alloc(2), extra).compile(pair())).toThrow('baseline source XML');
  });

  it('rejects unsupported edits and unrepresentable bytes before producing any sendable records', () => {
    for (const change of [{ GammaValue: 22 }, { Width: 201 }, { Brightness: 42, Height: 321 }]) {
      const config = pair();
      Object.assign(config.property, change);
      for (const derive of [
        () => config.binary,
        () => config.encode(),
        () => config.getParameters(),
        () => config.compile(),
      ]) {
        expect(derive).toThrow('unsupported RCFGX edit');
      }
      const xmlOnly = decodeReceivingCardConfig(config.encode({ discardBinary: true }));
      expect(xmlOnly.property).toMatchObject(change);
      expect(xmlOnly.binary).toBeUndefined();
    }
    for (const value of [-1, 256, 1.5, NaN]) {
      const config = pair();
      config.property.Brightness = value;
      expect(() => config.getParameters()).toThrow('integer from 0 to 255');
    }
    const otherDriver = pair(
      vendor,
      Buffer.from(xml.toString().replace('Chip_ICN2053', 'Chip_MBI5036')),
    );
    otherDriver.property.Brightness = 6;
    expect(() => otherDriver.compile()).toThrow('ICN2053 baseline');
  });

  it('requires corresponding register bytes and a consistent XML/BIN driver and brightness value', () => {
    const incomplete = pair(
      encodeScannerBinData([{ address: 0x0200000c, data: Buffer.from([81]), delay: 0 }]),
    );
    incomplete.property.RealBrightnessOf2053 = 37;
    expect(() => incomplete.binary).toThrow('no register for RealBrightnessOf2053');
    const noDriver = pair(
      encodeScannerBinData([{ address: 0x02000001, data: Buffer.from([255]), delay: 0 }]),
    );
    noDriver.property.Brightness = 42;
    expect(() => noDriver.getParameters()).toThrow('no driver type');
    const differentlyEncoded = pair(
      editScannerBinData(vendor, (address, data) => {
        if (address === 0x02000000) data[12] = 82;
      }),
    );
    differentlyEncoded.property.Brightness = 0;
    expect(() => differentlyEncoded.compile()).toThrow('driver differs');
    const conflict = pair(
      editScannerBinData(vendor, (address, data) => {
        if (address === 0x02000000) data[2] = 77;
      }),
    );
    conflict.property.RedBright = 1;
    expect(() => conflict.getParameters()).toThrow('disagree on RedBright');
  });
});
