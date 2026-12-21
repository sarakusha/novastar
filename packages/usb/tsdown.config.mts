import { defineConfig } from 'tsdown';

export default defineConfig({
  platform: 'node',
  entry: ['src/usb.ts'],
  clean: true,
  dts: true,
  // Share one binding and one set of claimed USB interfaces across import and require.
  format: 'cjs',
  target: 'es2022',
  sourcemap: true,
});
