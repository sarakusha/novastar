const { execFileSync } = require('node:child_process');
const { globSync, mkdirSync } = require('node:fs');

const assemblies = globSync('dll/**/*.dll').sort();
if (!assemblies.length) throw new Error('No DLLs found in dll/');

mkdirSync('decompiled', { recursive: true });
for (const assembly of assemblies) {
  // ILSpy 8 can truncate the output when several assemblies share one invocation.
  execFileSync(
    'dotnet',
    ['tool', 'run', 'ilspycmd', '--', '--disable-updatecheck', '-o', 'decompiled', assembly],
    { env: { ...process.env, DOTNET_ROLL_FORWARD: 'Major' }, stdio: 'inherit' },
  );
}
console.log(`Decompiled ${assemblies.length} assemblies.`);
