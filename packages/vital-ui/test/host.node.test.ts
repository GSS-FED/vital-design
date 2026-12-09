/*
 * The hosted per-component stylesheets (scripts/build-host.ts, dist/host):
 * each must work linked on its own, without carrying the icon set every
 * other file also carries. Run `pnpm run build` first.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from 'vitest';

const stylesDir = join(
  dirname(fileURLToPath(import.meta.url)),
  '../dist/host/styles',
);
const files = readdirSync(stylesDir).filter((file) =>
  file.endsWith('.css'),
);
const names = (css: string, pattern: RegExp) =>
  [
    ...new Set([...css.matchAll(pattern)].map((match) => match[1])),
  ].sort();

test('each component file defines exactly the icons it draws', () => {
  const mismatched = files
    .filter((file) => file !== 'icons.css')
    .flatMap((file) => {
      const css = readFileSync(join(stylesDir, file), 'utf8');
      const used = names(css, /var\(--vd-icon-([a-z0-9-]+)\)/g);
      const defined = names(css, /^ *--vd-icon-([a-z0-9-]+):/gm);
      return used.join() === defined.join()
        ? []
        : [{ file, used, defined }];
    });
  expect(mismatched).toEqual([]);
});

test('manifest.json lists every component file and what it inlines', () => {
  const manifest = JSON.parse(
    readFileSync(join(stylesDir, 'manifest.json'), 'utf8'),
  ) as Record<string, { includes: string[]; mentions: string[] }>;
  expect(Object.keys(manifest).sort()).toEqual(files.sort());
  expect(manifest['checkbox.css'].includes).toEqual([
    'choice.css',
    'icons.css',
  ]);
  expect(manifest['select.css'].mentions).toContain('native-select');
  // choice.css aligns checkboxes too; a mention is not full style coverage.
  expect(manifest['radio.css'].mentions).toContain('checkbox');
  expect(manifest['radio.css']).not.toHaveProperty('slots');
});
