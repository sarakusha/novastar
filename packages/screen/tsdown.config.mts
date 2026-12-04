import { defineConfig } from 'tsdown';

export default defineConfig({
  name: 'node',
  platform: 'node',
  entry: ['src/index.ts', 'src/getScreenLocation.ts', 'src/common.ts'],
  clean: true,
  dts: { sideEffects: true },
  format: ['cjs', 'esm'],
  minify: false,
  target: 'es2022',
  treeshake: true,
  sourcemap: true,
});
