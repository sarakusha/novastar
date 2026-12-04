import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

import codec, * as esm from '@novastar/codec';

test('import and require share every codec export', () => {
  const cjs = createRequire(import.meta.url)('@novastar/codec');
  assert.equal(codec, cjs);
  for (const [name, value] of Object.entries(cjs)) {
    assert.equal(esm[name], value, name);
  }
});
