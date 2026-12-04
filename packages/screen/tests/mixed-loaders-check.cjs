const test = require('node:test');

const checkMixedLoaders = require('./mixed-loaders.cjs');

test('ESM ScreenConfigurator accepts CommonJS Connection and Session', async () => {
  await checkMixedLoaders(require('@novastar/codec'), () => import('@novastar/screen'));
});
