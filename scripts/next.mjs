// Runs the Next.js CLI from a path with an uppercase drive letter.
//
// VS Code terminals on Windows often start in `d:\...` rather than `D:\...`.
// Node treats the two as different modules, so Turbopack loads React twice and
// rendering fails with "Cannot read properties of null (reading 'useContext')".
// On other platforms this simply forwards to `next`.
import { spawn } from 'node:child_process';
import path from 'node:path';

const root = process
  .cwd()
  .replace(/^[a-z]:/, (drive) => drive.toUpperCase());

const child = spawn(
  process.execPath,
  [path.join(root, 'node_modules/next/dist/bin/next'), ...process.argv.slice(2)],
  { cwd: root, stdio: 'inherit' }
);

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => child.kill(signal));
}
child.on('exit', (code) => process.exit(code ?? 1));
