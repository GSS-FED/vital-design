import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { optimize } from 'svgo';
import { expect, test } from 'vitest';
import { normalizeIconPaint } from './icon-paint';

const build = (svg: string) =>
  optimize(svg, { multipass: true, plugins: [normalizeIconPaint] })
    .data;

test('a two-colour source fails the build instead of losing a colour', () => {
  // A white line over a filled panel: both would become currentColor.
  const svg =
    '<svg viewBox="0 0 20 20" fill="none"><path d="M0 0H8V20H0Z" fill="#232332"/>' +
    '<line x1="2" y1="4" x2="4" y2="4" stroke="white" stroke-width="1.3"/></svg>';
  expect(() => build(svg)).toThrow(/more than one colour/);
});

test('one colour, with fill-opacity or a none fill, still builds', () => {
  const svg =
    '<svg viewBox="0 0 20 20" fill="none"><path d="M0 0H8V20H0Z" fill="#232332" fill-opacity="0.5"/>' +
    '<path d="M9 0H18" stroke="#232332" stroke-width="1.3"/></svg>';
  expect(build(svg)).toContain('currentColor');
});

test('every icon source in the repo is one colour', () => {
  const root = join(__dirname, '../src-v2/icons/_source');
  for (const folder of ['custom', 'fontawesome']) {
    for (const file of readdirSync(join(root, folder)).filter((f) =>
      f.endsWith('.svg'),
    )) {
      const svg = readFileSync(join(root, folder, file), 'utf8');
      expect(() => build(svg), file).not.toThrow();
    }
  }
});
