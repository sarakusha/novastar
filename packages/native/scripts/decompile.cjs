const { execFileSync } = require('node:child_process');
const console = require('node:console');
const { globSync, mkdirSync } = require('node:fs');

const assemblies = globSync('dll/**/*.dll').sort();
if (!assemblies.length) throw new Error('No DLLs found in dll/');

mkdirSync('decompiled', { recursive: true });
for (const assembly of assemblies) {
  // Only the receiving-card model is needed from the desktop application's data layer.
  const typeFilter = assembly.endsWith('Nova.DMLayer.Object.dll')
    ? ['-t', 'Nova.DMLayer.Object.DecodeParamCbb']
    : [];
  execFileSync(
    'dotnet',
    [
      'tool', 'run', 'ilspycmd', '--', '--disable-updatecheck',
      '-lv', 'CSharp8_0', ...typeFilter, '-o', 'decompiled', assembly,
    ],
    { stdio: 'inherit' },
  );
}
console.log(`Decompiled ${assemblies.length} assemblies.`);
