import { createRequire } from 'node:module';
import test from 'node:test';

import * as codec from '@novastar/codec';

import checkMixedLoaders from './mixed-loaders.cjs';

const require = createRequire(import.meta.url);

test('CommonJS ScreenConfigurator accepts ESM Connection and Session', async () => {
  await checkMixedLoaders(codec, () => require('@novastar/screen'));
});
