import { execFileSync } from 'node:child_process';
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { RULES_REPO } from '../scripts/rules-index';

test('published links open Markdown at the pinned commit before and after the skill move', ({
  onTestFinished,
}) => {
  // Keep the generated lock and guide isolated but share the package dependencies.
  const dir = mkdtempSync('.rules-test-');
  onTestFinished(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(join(dir, 'scripts'));
  for (const file of [
    'package.json',
    'support.yaml',
    'scripts/rules-index.ts',
    'scripts/sync-rules.ts',
    'scripts/build-llms.ts',
  ]) {
    copyFileSync(file, join(dir, file));
  }
  const repo = join(dir, 'rules');
  mkdirSync(repo);
  const git = (...args: string[]) =>
    execFileSync('git', ['-C', repo, ...args], {
      encoding: 'utf8',
    }).trim();
  git('init', '-q');
  git('remote', 'add', 'origin', RULES_REPO);
  const paths = [
    'components/button.md',
    'patterns/list.md',
    'tokens.md',
    'content.md',
  ];
  mkdirSync(join(repo, 'components'));
  mkdirSync(join(repo, 'patterns'));
  for (const path of paths)
    writeFileSync(join(repo, path), `# ${path}`);
  writeFileSync(
    join(repo, 'llms.txt'),
    paths.map((path) => `- [${path}](${path}): summary`).join('\n'),
  );
  function commit() {
    git('add', '.');
    git(
      '-c',
      'user.name=Test',
      '-c',
      'user.email=test@example.org',
      'commit',
      '-qm',
      'rules',
    );
    return git('rev-parse', 'HEAD');
  }
  const before = commit();
  const root = 'skills/vittal-design-rules/references';
  mkdirSync(join(repo, root), { recursive: true });
  for (const name of [
    'components',
    'patterns',
    'tokens.md',
    'content.md',
  ]) {
    git('mv', name, `${root}/${name}`);
    symlinkSync(
      `${root}/${name}`,
      join(repo, name),
      name.endsWith('.md') ? 'file' : 'dir',
    );
  }
  const after = commit();
  for (const sha of [before, after]) {
    execFileSync(process.execPath, [
      '--import',
      'tsx',
      join(dir, 'scripts/sync-rules.ts'),
      repo,
      sha,
    ]);
    execFileSync(process.execPath, [
      '--import',
      'tsx',
      join(dir, 'scripts/build-llms.ts'),
    ]);
    const guide = readFileSync(join(dir, 'dist/llms.txt'), 'utf8');
    for (const path of paths) {
      const blob = sha === before ? path : `${root}/${path}`;
      expect(
        guide.includes(
          `[${path}](${RULES_REPO}/-/blob/${sha}/${blob}): summary`,
        ),
        blob,
      ).toBe(true);
      expect(git('show', `${sha}:${blob}`)).toBe(`# ${path}`);
    }
  }
}, 15000);
