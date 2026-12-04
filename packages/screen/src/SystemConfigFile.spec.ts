import fs from 'node:fs';
import path from 'node:path';

import { decodeSystemConfig, encodeSystemConfig } from './SystemConfigFile';

const fixture = fs.readFileSync(path.resolve(__dirname, '../../../cfg/20210917.scfg'));

describe('SystemConfigFile', () => {
  it('round-trips the original XML byte for byte and writes changed native properties', () => {
    const config = decodeSystemConfig(fixture);
    expect(encodeSystemConfig(config)).toEqual(fixture);
    config.SacnBdProp!.Width = 123;
    config.ReduInfoList = [{ MasterSenderIndex: 1, MasterPortIndex: 2 }];
    const edited = encodeSystemConfig(config);
    expect(edited.toString()).toContain('<ReduInfoList><SenderRedundancyInfo>');
    expect(edited.toString()).toContain('<Width>123</Width>');
    expect(decodeSystemConfig(edited)).toEqual(config);
  });

  it('preserves unknown nodes, comments, namespaces and absent defaults on edits', () => {
    const original = Buffer.from(`<?xml version="1.0" encoding="utf-8"?>
<SystemParameterConfig xmlns:v="urn:vendor">
  <!-- before the list -->
  <ReduInfoList><SenderRedundancyInfo v:version="1"><MasterPortIndex>001</MasterPortIndex><v:Extra><![CDATA[x&y]]></v:Extra></SenderRedundancyInfo></ReduInfoList>
  <v:Extra name="one">verbatim</v:Extra>
  <v:Extra name="two">also</v:Extra>
</SystemParameterConfig>`);
    const config = decodeSystemConfig(original);
    expect(config.CaptureScreenFrame).toBe(30);
    config.ReduInfoList[0].SlavePortIndex = 5;
    const text = encodeSystemConfig(config).toString();
    expect(text).toContain('<!-- before the list -->');
    expect(text).toContain('v:version="1"');
    expect(text).toContain('<MasterPortIndex>001</MasterPortIndex>');
    expect(text).toContain('<v:Extra><![CDATA[x&y]]></v:Extra>');
    expect(text).toContain('<v:Extra name="one">verbatim</v:Extra>');
    expect(text).toContain('<v:Extra name="two">also</v:Extra>');
    expect(text).not.toContain('CaptureScreenFrame');
    expect(text).toContain('<SlavePortIndex>5</SlavePortIndex>');
  });

  it('writes newly created system configurations with the original field names and list tags', () => {
    const config = {
      ReduInfoList: [{ MasterSenderIndex: 1, MasterPortIndex: 2 }],
      ScreenCfgInfo: new Uint8Array([0x12, 0x34]),
      CaptureScreenFrame: 60,
    };
    const bytes = encodeSystemConfig(config);
    const text = bytes.toString();
    expect(text).toContain('<?xml version="1.0" encoding="utf-8"?>');
    expect(text).toContain('xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"');
    expect(text).toContain('<ReduInfoList><SenderRedundancyInfo>');
    expect(text).toContain('<ScreenCfgInfo>EjQ=</ScreenCfgInfo>');
    expect(decodeSystemConfig(bytes)).toMatchObject(config);
    expect(() => encodeSystemConfig({ ...config, CaptureScreenFrame: 1.5 })).toThrow();
  });

  it('encodes a new SCFG with nested chip data and a large binary screen section', () => {
    const source = decodeSystemConfig(fixture);
    const bytes = Uint8Array.from({ length: 200_000 }, (_, i) => i % 256);
    const config = { ...source, ScreenCfgInfo: bytes };
    const result = decodeSystemConfig(encodeSystemConfig(config));
    expect(result.ScreenCfgInfo?.byteLength).toBe(bytes.byteLength);
    expect(Buffer.from(result.ScreenCfgInfo!)).toEqual(Buffer.from(bytes));
    expect(result.SacnBdProp?.ChipPropey).toEqual(source.SacnBdProp?.ChipPropey);
    expect(result.SacnBdProp?.ConfigFileVersion?.HWProgramVersionList).toEqual(
      source.SacnBdProp?.ConfigFileVersion?.HWProgramVersionList,
    );
  });

  it('keeps the UTF-16 BOM and declaration while editing', () => {
    const original = Buffer.from(
      '\ufeff<?xml version="1.0" encoding="utf-16"?><SystemParameterConfig><ReduInfoList /></SystemParameterConfig>',
      'utf16le',
    );
    const config = decodeSystemConfig(original);
    expect(encodeSystemConfig(config)).toEqual(original);
    config.CaptureScreenFrame = 60;
    const edited = encodeSystemConfig(config);
    expect(edited.subarray(0, 2)).toEqual(Buffer.from([0xff, 0xfe]));
    expect(edited.toString('utf16le')).toContain('encoding="utf-16"');
    expect(decodeSystemConfig(edited).CaptureScreenFrame).toBe(60);
  });

  it('creates a previously absent list using the native chip subtype element name', () => {
    const source = decodeSystemConfig(
      Buffer.from(
        '<SystemParameterConfig><SacnBdProp><Width>160</Width></SacnBdProp></SystemParameterConfig>',
      ),
    );
    source.SacnBdProp!.ChipPropey = { '@_xsi:type': 'ChipFM6373ExtendProperty', RegValue: [5, 6] };
    const edited = encodeSystemConfig(source);
    expect(edited.toString()).toContain(
      '<RegValue><ushort>5</ushort><ushort>6</ushort></RegValue>',
    );
    expect(edited.toString()).toContain('xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"');
    const result = decodeSystemConfig(edited);
    expect(result.SacnBdProp!.ChipPropey).toMatchObject(source.SacnBdProp!.ChipPropey);
  });
});
