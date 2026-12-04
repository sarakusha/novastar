const assert = require('node:assert/strict');
const { readdirSync } = require('node:fs');
const path = require('node:path');
const test = require('node:test');

test('CommonJS exposes the root and API indexes and individual factories', () => {
  assert.equal(require('@novastar/native'), require('@novastar/native/index'));
  assert.equal(require('@novastar/native/api'), require('@novastar/native/api/index'));
  assert.equal(typeof require('@novastar/native/api/ReadMGCoefData'), 'function');
});

test('ESM exposes the root and API indexes and individual factories', async () => {
  assert.equal(await import('@novastar/native'), await import('@novastar/native/index'));
  assert.equal(await import('@novastar/native/api'), await import('@novastar/native/api/index'));
  const { default: readMGCoefData } = await import('@novastar/native/api/ReadMGCoefData');
  assert.equal(typeof readMGCoefData, 'function');
});

test('shared build chunks stay private to the package', async () => {
  const dist = path.dirname(require.resolve('@novastar/native'));
  const chunk = readdirSync(path.join(dist, '_chunks')).find(file => file.endsWith('.mjs'));
  assert.ok(chunk);
  const specifier = '@novastar/native/_chunks/' + path.basename(chunk, '.mjs');
  assert.throws(() => require.resolve(specifier), { code: 'ERR_PACKAGE_PATH_NOT_EXPORTED' });
  await assert.rejects(import(specifier), { code: 'ERR_PACKAGE_PATH_NOT_EXPORTED' });
});
