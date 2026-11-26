import { execSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const pkgDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const repoRoot = resolve(pkgDir, '../..');
const sourceTokens = resolve(repoRoot, 'src-v2/styles/tokens/tokens.css');
const targetDir = resolve(pkgDir, 'dist');
const targetTokens = resolve(targetDir, 'tokens.css');

if (!existsSync(sourceTokens)) {
  execSync('pnpm run tokens:build:css', { cwd: repoRoot, stdio: 'inherit' });
}

mkdirSync(targetDir, { recursive: true });
copyFileSync(sourceTokens, targetTokens);
