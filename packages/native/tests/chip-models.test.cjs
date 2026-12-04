const assert = require('node:assert/strict');
const test = require('node:test');
const { SingleRefreshRateParam } = require('@novastar/native/SingleRefreshRateParam');
const { ChipMBI5254RGBVExtendProperty } = require('@novastar/native/ChipMBI5254RGBVExtendProperty');
const { LEDDisplyType, LEDDisplyTypeEnum } = require('@novastar/native/LEDDisplyType');
const { NSCardType, NSCardTypeEnum } = require('@novastar/native/NSCardType');
const { ScanBoardProperty } = require('@novastar/native/ScanBoardProperty');
const { VideoSource, VideoSourceEnum } = require('@novastar/native/VideoSource');
const { ChipBaseExtendPropey, DecodeChipParamBase } = require('@novastar/native/unions');

test('a refresh-rate parameter decodes and re-encodes the named chip model', () => {
  const xml = {
    RefreshRateParam: { '@_xsi:type': 'Chip2200ExtendProperty', RegisterList: 'AQI=' },
  };
  const result = SingleRefreshRateParam.decode(xml);
  assert.equal(result._tag, 'Right');
  assert.deepEqual(result.right.RefreshRateParam.RegisterList, new Uint8Array([1, 2]));
  assert.deepEqual(SingleRefreshRateParam.encode(result.right), xml);
});

test('a nested concrete color channel needs no xsi:type', () => {
  const result = ChipMBI5254RGBVExtendProperty.decode({ RedProperty: { CurrentGain: '12' } });
  assert.equal(result._tag, 'Right');
  assert.equal(result.right.RedProperty.CurrentGain, 12);
  assert.equal(result.right.RedProperty['@_xsi:type'], undefined);
});

test('a nullable C# byte array decodes and encodes as base64', () => {
  const raw = { '@_xsi:type': 'ChipLS9903ExtendProperty', OEData: 'AQI=' };
  const result = ChipBaseExtendPropey.decode(raw);
  assert.equal(result._tag, 'Right');
  assert.deepEqual(result.right.OEData, new Uint8Array([1, 2]));
  assert.equal(ChipBaseExtendPropey.encode(result.right).OEData, 'AQI=');
});

test('ICN2065 and ICND2055 use the register defaults from the serialized config models', () => {
  for (const tag of ['ChipICN2065ExtendProperty', 'ChipICND2055ExtendProperty']) {
    const result = ChipBaseExtendPropey.decode({ '@_xsi:type': tag });
    assert.equal(result._tag, 'Right');
    assert.equal(result.right.Gain, 185);
    assert.equal(result.right.FirstRegValue, 85);
  }
});

test('only members of the selected chip family are accepted', () => {
  const raw = { '@_xsi:type': 'ChipDP32019DecodeParam', BlankPattern: 'false' };
  assert.equal(ChipBaseExtendPropey.decode(raw)._tag, 'Left');
  const result = DecodeChipParamBase.decode(raw);
  assert.equal(result._tag, 'Right');
  assert.equal(result.right.BlankPattern, false);
  assert.equal(result.right.Registor, 8);
});

test('legacy LowGray and current X-bit fields keep independent values', () => {
  const result = ScanBoardProperty.decode({ LowGray: '4', LowGrayXbitClose: '6', LowGrayXbitOpen: '8' });
  assert.equal(result._tag, 'Right');
  assert.equal(result.right.LowGray, 4);
  assert.equal(result.right.LowGrayXbitClose, 6);
  assert.equal(result.right.LowGrayXbitOpen, 8);
  assert.equal(ScanBoardProperty.encode(result.right).LowGray, 4);
  assert.equal(ScanBoardProperty.decode({ LowGrayXbitClose: '6' }).right.LowGray, 2);
});

test('receiver decode parameters read XML UTF-16 code units with vendor defaults', () => {
  const raw = { DecodeParamCBB: { DecodeRamTableA: { char: ['65', '65535'] } } };
  const result = ScanBoardProperty.decode(raw);
  assert.equal(result._tag, 'Right');
  assert.equal(result.right.DecodeParamCBB.ABCDCode, 27);
  assert.equal(result.right.DecodeParamCBB.TimingTableMultiple, 16);
  assert.deepEqual(result.right.DecodeParamCBB.DecodeRamTableA, [65, 65535]);

  const invalid = { DecodeParamCBB: { DecodeRamTableA: { char: ['65536'] } } };
  assert.equal(ScanBoardProperty.decode(invalid)._tag, 'Left');
});

test('older chip XML keeps removed register fields with their original widths', () => {
  const fields = [
    ['ChipHG2248RGBVExtendProperty', 'RZ_T1L', 65535],
    ['ChipICND1065LRGBVExtendProperty', 'CustomSubField', 255],
    ['ChipMBI5864RGBVExtendProperty', 'LowGray', 255],
    ['ChipTBS2218RGBVExtendProperty', 'DummyTime', 255],
    ['ChipTBS5266ARGBVExtendProperty', 'DummyTime', 255],
    ['ChipTBS5266BRGBVExtendProperty', 'DummyTime', 255],
  ];
  for (const [type, field, max] of fields) {
    const tag = { '@_xsi:type': type };
    const result = ChipBaseExtendPropey.decode({ ...tag, [field]: String(max) });
    assert.equal(result._tag, 'Right', type);
    assert.equal(result.right[field], max, type);
    assert.equal(ChipBaseExtendPropey.encode(result.right)[field], max, type);
    assert.equal(ChipBaseExtendPropey.decode({ ...tag, [field]: String(max + 1) })._tag, 'Left', type);
    assert.equal(ChipBaseExtendPropey.decode(tag).right[field], undefined, type);
  }
});

test('older XML can still use the common irregular display type', () => {
  assert.equal(LEDDisplyTypeEnum.CommonIrregularType, 3);
  assert.deepEqual(LEDDisplyType.decode('CommonIrregularType'), { _tag: 'Right', right: 3 });
  assert.equal(LEDDisplyType.encode(3), 'CommonIrregularType');
});

test('the legacy video source enum keeps its published names and values', () => {
  for (const [name, id] of [['Bit8', 0], ['Bit10', 1], ['Bit10HDR', 2], ['unkown', 3]]) {
    assert.equal(VideoSourceEnum[name], id);
    assert.deepEqual(VideoSource.decode(name), { _tag: 'Right', right: id });
    assert.equal(VideoSource.encode(id), name);
  }
});

test('older and current T10 and T20 devices have distinct wire IDs', () => {
  for (const [name, id] of [['T10_O', 38440], ['T20_O', 38458], ['T10', 38462], ['T20', 38463]]) {
    assert.equal(NSCardTypeEnum[name], id);
    assert.deepEqual(NSCardType.decode(name), { _tag: 'Right', right: id });
    assert.deepEqual(NSCardType.decode(id), { _tag: 'Right', right: id });
    assert.equal(NSCardType.encode(id), name);
  }
});

test('GS6112 extension decodes with the four serialized register defaults', () => {
  const raw = { '@_xsi:type': 'ChipGS6112ExtendProperty', TurningPointVoltage: '7' };
  const result = ChipBaseExtendPropey.decode(raw);
  assert.equal(result._tag, 'Right');
  assert.equal(result.right.TurningPointVoltage, 7);
  for (const color of ['Red', 'Green', 'Blue', 'VRed']) {
    assert.equal(result.right[`${color}RegValueConfigFirst`], 23);
  }
});

test('the DP32020x2 decode subtype belongs to the decode-chip union', () => {
  const raw = { '@_xsi:type': 'ChipDP32020x2DecodeParam', BlankPattern: 'false' };
  const result = DecodeChipParamBase.decode(raw);
  assert.equal(result._tag, 'Right');
  assert.equal(result.right.BlankPattern, false);
  assert.equal(result.right.Registor, 8);
  assert.equal(ChipBaseExtendPropey.decode(raw)._tag, 'Left');
});
