import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

import { discoverUsbDevices, findUsbDevices, usb, UsbBinding, watchUsbDevices } from '@novastar/usb';

test('ESM and CommonJS consumers share one native USB binding', () => {
  const cjs = createRequire(import.meta.url)('@novastar/usb');
  assert.equal(usb, cjs.usb);
  assert.ok(usb instanceof UsbBinding);
  assert.equal(findUsbDevices, cjs.findUsbDevices);
  assert.equal(discoverUsbDevices, cjs.discoverUsbDevices);
  assert.equal(watchUsbDevices, cjs.watchUsbDevices);
});
