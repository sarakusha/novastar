const { execFileSync } = require('node:child_process');
const console = require('node:console');
const process = require('node:process');

function checkVersion(name, version, supported, expected) {
  console.log(`${name} ${version}`);
  if (!supported) throw new Error(`${name} requires ${expected}`);
}

try {
  const [major, minor] = process.versions.node.split('.').map(Number);
  checkVersion('Node.js', process.versions.node, major === 26 && minor >= 13, '26 LTS (26.13+)');

  const { version } = require('typescript/package.json');
  checkVersion('TypeScript', version, version.startsWith('6.'), '6.x');

  const sdk = execFileSync('dotnet', ['--version'], { encoding: 'utf8' }).trim();
  checkVersion('.NET SDK', sdk, Number.parseInt(sdk, 10) >= 10, '10 or later');

  try {
    execFileSync('dotnet', ['tool', 'run', 'ilspycmd', '--', '--version'], {
      stdio: 'inherit',
    });
  } catch {
    throw new Error('Could not run the project decompiler. Run dotnet tool restore in packages/native.');
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
