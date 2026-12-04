import fs from 'node:fs';
import path from 'node:path';

import Zip from 'adm-zip';

import { crc16 } from './common';
import {
  decodeReceivingCardConfig,
  encodeReceivingCardConfig,
  getReceivingCardParameters,
  loadReceivingCardConfig,
  ReceivingCardConfig,
} from './ReceivingCardConfig';
import { loadSystemConfig } from './SystemConfigFile';

const fixturePath = path.resolve(__dirname, '../../../cfg/Q8_ICND2153_40x40.rcfgx');
const fixture = fs.readFileSync(fixturePath);
const source = new Zip(fixture);
const [xmlEntry, binEntry] = source.getEntries();
const xml = xmlEntry.getData();
const binary = binEntry.getData();

function makeArchive(entries: readonly (readonly [string, Buffer])[]): Buffer {
  const zip = new Zip({ noSort: true });
  entries.forEach(([name, data]) => zip.addFile(name, data));
  return zip.toBuffer();
}

describe('ReceivingCardConfig', () => {
  it('round-trips an original RCFGX byte for byte and guards its RCCB snapshot', () => {
    const config = loadReceivingCardConfig(fixturePath);
    expect(config.property.ChipPropey?.['@_xsi:type']).toBe('Chip2053ExtendPropety');
    const copy = config.binary!;
    copy.fill(0);
    expect(config.binary).toEqual(binary);
    const params = getReceivingCardParameters(config);
    expect(params.length).toBeGreaterThan(0);
    const bytes = Buffer.from(params[0].data);
    params[0].data.fill(0);
    expect(getReceivingCardParameters(config)[0].data).toEqual(bytes);
    expect(encodeReceivingCardConfig(config)).toEqual(fixture);
  });

  it('finds the configuration behind BIN and unrelated XML entries, preserving extras', () => {
    const data = makeArchive([
      [binEntry.entryName, binary],
      ['Extra.xml', Buffer.from('<Extra/>')],
      [xmlEntry.entryName, xml],
      ['Notes.bin', Buffer.from([8, 9])],
    ]);
    const config = decodeReceivingCardConfig(data);
    expect(encodeReceivingCardConfig(config)).toEqual(data);
    config.property.Brightness = 42;
    config.property.Width = 201;
    expect(() => getReceivingCardParameters(config)).toThrow('properties changed');
    expect(() => config.binary).toThrow('properties changed');
    expect(() => encodeReceivingCardConfig(config)).toThrow('discardBinary');
    const saved = encodeReceivingCardConfig(config, { discardBinary: true });
    const archive = new Zip(saved);
    expect(archive.getEntries().map(({ entryName }) => entryName)).toEqual([
      binEntry.entryName,
      'Extra.xml',
      xmlEntry.entryName,
      'Notes.bin',
    ]);
    expect(archive.readFile('Extra.xml')).toEqual(Buffer.from('<Extra/>'));
    expect(archive.readFile('Notes.bin')).toEqual(Buffer.from([8, 9]));
    expect(archive.readFile(binEntry.entryName)).toEqual(Buffer.from([0, 0]));
    const decoded = decodeReceivingCardConfig(saved);
    expect(decoded.property.Brightness).toBe(42);
    expect(decoded.binary).toBeUndefined();
    expect(() => getReceivingCardParameters(decoded)).toThrow('sendable RCCB');
  });

  it('recognizes XML-only archives without a BIN and rejects corrupt RCCB', () => {
    const xmlOnly = makeArchive([[xmlEntry.entryName, xml]]);
    const config = decodeReceivingCardConfig(xmlOnly);
    expect(config.binary).toBeUndefined();
    expect(() => getReceivingCardParameters(config)).toThrow('sendable RCCB');
    expect(encodeReceivingCardConfig(config)).toEqual(xmlOnly);
    config.property.Brightness = 25;
    const edited = encodeReceivingCardConfig(config);
    expect(new Zip(edited).readFile(binEntry.entryName)).toEqual(Buffer.from([0, 0]));
    expect(decodeReceivingCardConfig(edited).property.Brightness).toBe(25);

    const corrupt = Buffer.from(binary);
    corrupt[corrupt.length - 1] ^= 0xff;
    const badRccb = makeArchive([
      [xmlEntry.entryName, xml],
      [binEntry.entryName, corrupt],
    ]);
    expect(() => decodeReceivingCardConfig(badRccb)).toThrow('CRC');
  });

  it('creates a vendor XML-only archive from receiving-card properties in a real SCFG', () => {
    const pathname = path.resolve(__dirname, '../../../cfg/20210917.scfg');
    const property = loadSystemConfig(pathname).SacnBdProp!;
    const constructed = ReceivingCardConfig.fromProperty(property, 'from-scfg');
    const encoded = encodeReceivingCardConfig(constructed);
    const zip = new Zip(encoded);
    expect(zip.getEntries().map(({ entryName }) => entryName)).toEqual([
      'from-scfg.xml',
      'from-scfg.bin',
    ]);
    expect(zip.readFile('from-scfg.bin')).toEqual(Buffer.from([0, 0]));
    const decoded = decodeReceivingCardConfig(encoded);
    expect(decoded.property.Width).toBe(property.Width);
    expect(decoded.property.ChipPropey).toEqual(property.ChipPropey);
    expect(() => getReceivingCardParameters(decoded)).toThrow('sendable RCCB');
    expect(() => ReceivingCardConfig.fromProperty(property, '../invalid')).toThrow('filename');
  });

  it('checks the ZIP central directory CRC and declared size', () => {
    const corrupt = Buffer.from(fixture);
    const centralHeader = corrupt.indexOf(Buffer.from([0x50, 0x4b, 0x01, 0x02]));
    corrupt[centralHeader + 16] ^= 0xff;
    expect(() => decodeReceivingCardConfig(corrupt)).toThrow('CRC');

    const huge = Buffer.from(fixture);
    huge.writeUInt32LE(256 * 1024 * 1024, centralHeader + 24);
    expect(() => decodeReceivingCardConfig(huge)).toThrow('too large');
  });

  it('rejects RCCB records that run past the end of the register address space', () => {
    const invalid = Buffer.from(binary);
    let record = 64;
    while (invalid.readUInt32LE(record + 10) < 2) record += invalid.readUInt32LE(record);
    invalid.writeUInt32LE(0xffffffff, record + 6);
    invalid.writeUInt16LE(crc16(invalid.subarray(64), 0x5555), 8);
    const archive = makeArchive([
      [xmlEntry.entryName, xml],
      [binEntry.entryName, invalid],
    ]);
    expect(() => decodeReceivingCardConfig(archive)).toThrow('record');
  });
});
