/*
 * The icon set (scripts/build-icons.ts, from src-v2/icons/_source): the names
 * support.yaml lets agents use must be exactly the icons that exist, and
 * icons.css must draw every one of them. Adding or removing a source SVG
 * fails here until support.yaml's icon data-name list matches.
 */
import { expect, test } from 'vitest';
import { parse } from 'yaml';
import iconsCss from '../dist/icons.css?raw';
import iconsJson from '../dist/icons.json?raw';
import { type Contract } from '../src/verify';
import supportYaml from '../support.yaml?raw';

const contract = (parse(supportYaml) as { components: Contract })
  .components;
const icons = (
  JSON.parse(iconsJson) as { icons: Record<string, { body: string }> }
).icons;

test('support.yaml lists every icon in the set, and only those', () => {
  expect(contract.icon.attributes!['data-name'].values).toEqual(
    Object.keys(icons),
  );
});

test('icons.css draws every icon from its own file', () => {
  for (const name of Object.keys(icons))
    expect(iconsCss).toContain(
      `[data-name='${name}'] { --vd-icon: url('./icons/${name}.svg'); }`,
    );
});
