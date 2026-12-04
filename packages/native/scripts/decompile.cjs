const { execFileSync } = require('node:child_process');
const console = require('node:console');
const { globSync, mkdirSync } = require('node:fs');

const assemblies = globSync('dll/**/*.dll').sort();
if (!assemblies.length) throw new Error('No DLLs found in dll/');

mkdirSync('decompiled', { recursive: true });
for (const assembly of assemblies) {
  // Keep each assembly complete and use the C# syntax understood by the generator.
  execFileSync(
    'dotnet',
    [
      'tool', 'run', 'ilspycmd', '--', '--disable-updatecheck',
      '-lv', 'CSharp8_0', '-o', 'decompiled', assembly,
    ],
    { stdio: 'inherit' },
  );
}
console.log(`Decompiled ${assemblies.length} assemblies.`);
