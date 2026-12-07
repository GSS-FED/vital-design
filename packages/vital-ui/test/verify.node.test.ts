/*
 * verify.ts's list of the data-* attributes @ui-sdk/core writes must match
 * the installed @ui-sdk/core, or strict checks would flag new state
 * attributes as typos (or let removed ones pass). After an upgrade, copy
 * the names this test prints into UI_SDK_ATTRIBUTES.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { expect, test } from 'vitest';
import { UI_SDK_ATTRIBUTES } from '../src/verify';

const dist = join(
  dirname(createRequire(import.meta.url).resolve('@ui-sdk/core')),
);

test('UI_SDK_ATTRIBUTES lists what @ui-sdk/core writes', () => {
  const names = new Set<string>();
  for (const file of readdirSync(dist, { recursive: true }))
    if (String(file).endsWith('.js'))
      for (const [, name] of readFileSync(
        join(dist, String(file)),
        'utf8',
      ).matchAll(/["'`](data-[a-z][a-z-]*[a-z])["'`]/g))
        if (name !== 'data-slot') names.add(name);
  expect([...UI_SDK_ATTRIBUTES]).toEqual([...names].sort());
});
