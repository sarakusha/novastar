import { defineConfig } from 'tsdown';

export default defineConfig({
  name: 'node',
  platform: 'node',
  entry: ['src/serial.ts'],
  clean: true,
  dts: true,
  format: ['cjs', 'esm'],
  minify: false,
  target: 'es2022',
  treeshake: true,
  sourcemap: true,
});
