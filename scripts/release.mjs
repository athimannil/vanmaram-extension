// Tests and builds the extension, then puts the files for the stores in release/.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = resolve(root, 'release');
const { version } = JSON.parse(
  readFileSync(resolve(root, 'package.json'), 'utf8')
);
const zipPath = (name) =>
  resolve(out, `vanmaram-extension-${version}-${name}.zip`);
const run = (command, args, cwd = root) =>
  execFileSync(command, args, { cwd, stdio: 'inherit' });

// The source zip holds the last commit, so it must match what is built
const changes = execFileSync('git', ['status', '--porcelain'], {
  cwd: root,
  encoding: 'utf8',
});
if (changes) {
  console.error(`Commit or remove these changes first:\n${changes}`);
  process.exit(1);
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out);

run('npm', ['test']);

for (const browser of ['chrome', 'edge', 'firefox', 'opera', 'safari']) {
  run('npm', ['run', `build:${browser}`]);
  // -D leaves out folder entries, -X leaves out details of this computer
  run('zip', ['-qrDX', zipPath(browser), '.'], resolve(root, 'dist', browser));
}

run('git', [
  'archive',
  '--format=zip',
  `--output=${zipPath('source-for-firefox')}`,
  'HEAD',
]);

console.log(`\nVersion ${version} is ready in ${out}`);
