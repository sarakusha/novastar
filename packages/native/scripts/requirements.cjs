const { execFileSync } = require('node:child_process');
const console = require('node:console');
const process = require('node:process');

function checkVersion(name, version, supported, expected) {
  console.log(`${name} ${version}`);
  if (!supported) throw new Error(`${name} requires ${expected}`);
}

try {
  const [major, minor] = process.versions.node.split('.').map(Number);
  checkVersion(
    'Node.js',
    process.versions.node,
    (major === 22 && minor >= 18) || major >= 24,
    '22.18+ on the 22.x line or 24+',
  );

  const { version } = require('typescript/package.json');
  checkVersion('TypeScript', version, version.startsWith('6.'), '6.x');

  const sdk = execFileSync('dotnet', ['--version'], { encoding: 'utf8' }).trim();
  checkVersion('.NET SDK', sdk, Number.parseInt(sdk, 10) >= 8, '8 or later');

  try {
    execFileSync('dotnet', ['tool', 'run', 'ilspycmd', '--', '--version'], {
      env: { ...process.env, DOTNET_ROLL_FORWARD: 'Major' },
      stdio: 'inherit',
    });
  } catch {
    throw new Error('Could not run the project decompiler. Run pnpm run ilspycmd:install.');
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
