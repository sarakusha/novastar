const { execFileSync } = require('node:child_process');
const { existsSync, mkdtempSync, renameSync, rmSync } = require('node:fs');
const path = require('node:path');

// Keep the checked-in output if the SDK, inputs or C# conversion fail.
const output = mkdtempSync('generated-');
try {
  execFileSync('dotnet', ['run', '--', './decompiled', output, './lib/common'], {
    stdio: 'inherit',
  });
  for (const required of ['Session.ts', 'unions/index.ts']) {
    if (!existsSync(path.join(output, required))) {
      throw new Error(`Missing ${required}. Check the C# inputs in decompiled/.`);
    }
  }
  rmSync('generated', { recursive: true, force: true });
  renameSync(output, 'generated');
} finally {
  rmSync(output, { recursive: true, force: true });
}
