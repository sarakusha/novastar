const test = require('node:test');

const checkMixedLoaders = require('./mixed-loaders.cjs');

test('reads and writes SCR files immediately after require', () => {
  const { readFileSync } = require('node:fs');
  const path = require('node:path');
  const assert = require('node:assert/strict');
  const { decodeScreenConfig, encodeScreenConfig } = require('@novastar/screen');
  const bytes = readFileSync(path.resolve(__dirname, '../../../cfg/test.scr'));
  const config = decodeScreenConfig(bytes);
  assert.deepEqual(encodeScreenConfig(config), bytes);
});

test('ESM ScreenConfigurator accepts CommonJS Connection and Session', async () => {
  await checkMixedLoaders(require('@novastar/codec'), () => import('@novastar/screen'));
});
