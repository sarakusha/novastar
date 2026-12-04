const assert = require('node:assert/strict');
const test = require('node:test');
const t = require('io-ts');

const { Base64, XMLArray, withDefault, xmlSubtypeUnion } = require('@novastar/native/common');

const tag = '@_xsi:type';
const base = t.exact(t.type({ enabled: withDefault(t.boolean, false) }));
const ChipA = t.intersection([base, t.type({ limit: withDefault(t.number, 10) })]);
const ChipB = t.intersection([base, t.type({ bytes: Base64 })]);
const family = xmlSubtypeUnion('ChipBase', base, { ChipA, ChipB });

test('a tag selects exactly one subtype and applies only its defaults', () => {
  const decoded = family.decode({ [tag]: 'ChipA' });
  assert.deepEqual(decoded, {
    _tag: 'Right',
    right: { [tag]: 'ChipA', enabled: false, limit: 10 },
  });
  assert.ok(family.is(decoded.right));
  assert.equal(family.decode({ [tag]: 'ChipB' })._tag, 'Left');
  assert.equal(family.decode({ [tag]: 'ChipA', limit: 'invalid' })._tag, 'Left');
  assert.equal(family.is({ [tag]: 'ChipA', enabled: false }), false);
  assert.equal(family.is({ [tag]: 'ChipB', enabled: false, bytes: 'AQI=' }), false);
});

test('unknown, malformed and inherited registry keys are rejected', () => {
  for (const invalidTag of [
    'UnknownChip',
    'chipa',
    'ns:ChipA',
    'constructor',
    '__proto__',
    null,
    3,
  ]) {
    const invalid = { [tag]: invalidTag, enabled: false };
    const decoded = family.decode(invalid);
    assert.equal(decoded._tag, 'Left');
    assert.equal(decoded.left[0].context.at(-1).key, tag);
    if (typeof invalidTag === 'string') {
      assert.equal(decoded.left[0].message, `Unknown xsi:type "${invalidTag}" for ChipBase`);
    }
    assert.equal(family.is(invalid), false);
    assert.throws(() => family.encode(invalid), TypeError);
  }
});

test('the base codec accepts both untagged values and the exact family name', () => {
  const untagged = { enabled: false };
  const tagged = { [tag]: 'ChipBase', enabled: false };
  assert.deepEqual(family.decode({}), t.success(untagged));
  assert.deepEqual(family.decode({ [tag]: 'ChipBase' }), t.success(tagged));
  assert.ok(family.is(untagged));
  assert.ok(family.is(tagged));
  assert.deepEqual(family.encode(untagged), untagged);
  assert.deepEqual(family.encode(tagged), tagged);
  assert.equal(family.decode(null)._tag, 'Left');
});

test('encoding a nested subtype transforms its bytes and keeps the untagged base form', () => {
  const container = t.type({ first: family, second: family });
  const input = {
    first: { [tag]: 'ChipB', enabled: true, bytes: 'AQI=' },
    second: { enabled: false },
  };
  const decoded = container.decode(input);
  assert.deepEqual(
    decoded,
    t.success({
      first: { [tag]: 'ChipB', enabled: true, bytes: new Uint8Array([1, 2]) },
      second: { enabled: false },
    }),
  );
  assert.ok(container.is(decoded.right));
  assert.deepEqual(container.encode(decoded.right), input);
});


test('exposes the XML element name and selected codec without changing validation or encoding', () => {
  const list = XMLArray(t.number, 'int');
  const subtype = t.intersection([base, t.type({ list })]);
  const union = xmlSubtypeUnion('ChipBase', base, { ChipA: subtype });
  assert.equal(union.selectXmlSubtype(undefined), base);
  assert.equal(union.selectXmlSubtype('ChipBase'), base);
  assert.equal(union.selectXmlSubtype('ChipA'), subtype);
  assert.equal(union.selectXmlSubtype('__proto__'), undefined);
  assert.equal(union.selectXmlSubtype('ChipA').types[1].props.list.xmlItemName, 'int');
  const input = { [tag]: 'ChipA', enabled: false, list: { int: [1, 2] } };
  const value = { [tag]: 'ChipA', enabled: false, list: [1, 2] };
  assert.deepEqual(union.decode(input), t.success(value));
  assert.deepEqual(union.encode(value), value);
});
