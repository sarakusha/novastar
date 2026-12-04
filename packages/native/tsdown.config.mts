import { globSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'tsdown';

const entries = Object.fromEntries(
  globSync('generated/**/*.ts').map(file => [
    path.relative('generated', file.slice(0, file.length - path.extname(file).length)),
    fileURLToPath(new URL(file, import.meta.url)),
  ])
);

export default defineConfig({
  name: 'node',
  platform: 'node',
  entry: { ...entries, common: 'lib/common/index.ts' },
  clean: true,
  dts: true,
  format: ['cjs', 'esm'],
  outputOptions: (options, format) => ({
    ...options,
    chunkFileNames: `_chunks/[name]-[hash].${format === 'cjs' ? 'cjs' : 'mjs'}`,
  }),
  minify: false,
  target: 'es2022',
  treeshake: true,
  sourcemap: true,
});
