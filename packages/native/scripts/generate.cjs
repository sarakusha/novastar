const { execFileSync } = require('node:child_process');
const { existsSync, mkdirSync, mkdtempSync, renameSync, rmSync, rmdirSync } = require('node:fs');
const path = require('node:path');
const process = require('node:process');

const root = path.resolve(__dirname, '..');
const generated = path.join(root, 'generated');
const types = path.join(root, 'lib/common/types.ts');
const options = { cwd: root, stdio: 'inherit' };

function runNodeTool(name, ...args) {
  const manifest = require.resolve(`${name}/package.json`);
  const cli = path.resolve(path.dirname(manifest), require(manifest).bin[name]);
  execFileSync(process.execPath, [cli, ...args], options);
}

// Keep the previous output available until conversion, post-processing and lint all succeed.
const output = mkdtempSync(`${generated}-`);
const packedTypes = 'common-types.tmp.ts';
try {
  execFileSync('dotnet', ['run', '--', './decompiled', output, './lib/common'], options);
  for (const required of ['Session.ts', 'unions/index.ts', 'ReceivingCardModels.ts']) {
    if (!existsSync(path.join(output, required))) {
      throw new Error(`Missing ${required}. Check the C# inputs in decompiled/.`);
    }
  }
  runNodeTool('ts-node', 'post-gen/splitter.ts', output);
  runNodeTool('ts-node', 'post-gen/pack.ts', output, path.join(output, packedTypes));
  runNodeTool('eslint', '--fix', output);

  const swap = path.join(root, '.generate-swap');
  const previous = path.join(swap, 'generated');
  mkdirSync(swap);
  try {
    if (existsSync(generated)) renameSync(generated, previous);
    try {
      renameSync(output, generated);
      renameSync(path.join(generated, packedTypes), types);
    } catch (error) {
      if (!existsSync(output)) renameSync(generated, output);
      if (existsSync(previous)) renameSync(previous, generated);
      throw error;
    }
    rmSync(previous, { recursive: true, force: true });
  } finally {
    rmdirSync(swap);
  }
} finally {
  rmSync(output, { recursive: true, force: true });
}
