const assert = require('node:assert/strict');
const test = require('node:test');
const { SingleRefreshRateParam } = require('@novastar/native/SingleRefreshRateParam');
const { ChipMBI5254RGBVExtendProperty } = require('@novastar/native/ChipMBI5254RGBVExtendProperty');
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
