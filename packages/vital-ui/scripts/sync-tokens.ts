import { execSync } from 'node:child_process';
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const pkgDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const repoRoot = resolve(pkgDir, '../..');
const sourceTokens = resolve(
  repoRoot,
  'src-v2/styles/tokens/tokens.css',
);
const targetDir = resolve(pkgDir, 'dist');
const targetTokens = resolve(targetDir, 'tokens.css');

// Always rebuild: the generated file is gitignored, so an existing copy may
// predate the tokens/ sources (after a pull or rebase).
execSync('pnpm run tokens:build:css', {
  cwd: repoRoot,
  stdio: 'inherit',
});

mkdirSync(targetDir, { recursive: true });
copyFileSync(sourceTokens, targetTokens);
