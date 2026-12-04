import fs from 'node:fs';
import path from 'node:path';

// Keep the previous file available until a complete replacement is ready in the same directory.
export function writeConfigFile(pathname: string, bytes: Buffer): void {
  const mode = fs.statSync(pathname, { throwIfNoEntry: false })?.mode;
  const temporaryDirectory = fs.mkdtempSync(path.join(path.dirname(pathname), '.novastar-'));
  try {
    const temporaryFile = path.join(temporaryDirectory, path.basename(pathname));
    fs.writeFileSync(temporaryFile, bytes);
    if (mode !== undefined) fs.chmodSync(temporaryFile, mode & 0o777);
    fs.renameSync(temporaryFile, pathname);
  } finally {
    fs.rmSync(temporaryDirectory, { force: true, recursive: true });
  }
}
