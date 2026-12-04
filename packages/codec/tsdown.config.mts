import { defineConfig } from 'tsdown';

export default defineConfig({
  name: 'node',
  platform: 'node',
  entry: ['src/index.ts'],
  clean: true,
  dts: true,
  format: 'cjs',
  plugins: [
    {
      name: 'codec-esm-wrapper',
      generateBundle(_options, bundle) {
        const entry = bundle['index.cjs'];
        if (entry?.type !== 'chunk') return;

        // Session extensions and instanceof checks must see the same constructors in both formats.
        this.emitFile({
          type: 'asset',
          fileName: 'index.mjs',
          source: `import codec from './index.cjs';
export default codec;
export const { ${entry.exports.join(', ')} } = codec;
`,
        });
        this.emitFile({
          type: 'asset',
          fileName: 'index.d.mts',
          source: "export * from './index.cjs';\nexport { default } from './index.cjs';\n",
        });
      },
    },
  ],
  minify: false,
  target: 'es2022',
  treeshake: true,
  sourcemap: true,
});
