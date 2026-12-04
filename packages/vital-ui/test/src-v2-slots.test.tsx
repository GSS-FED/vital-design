/*
 * How src-v2 (the registry's React components, built on Base UI) names the
 * contract's parts. For each component in src-v2.yaml, renders every docs
 * example in its src-v2 folders, opens their popups, and records each
 * data-slot that appears with the data-* attributes and values it carried.
 * Those are compared with support.yaml through the aliases in src-v2.yaml and
 * written as one table, __snapshots__/src-v2-slots.md, so a change on either
 * side shows up as a reviewable diff. Update with
 * `pnpm exec vitest run test/src-v2-slots.test.tsx -u`.
 *
 * This records differences; it doesn't require the two to match. It fails
 * only when src-v2.yaml goes stale: an alias whose src-v2 slot no longer
 * renders or whose contract slot no longer exists.
 */
import type { ComponentType } from 'react';
import { describe, expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { userEvent } from 'vitest/browser';
import { parse } from 'yaml';
import srcV2Yaml from '../src-v2.yaml?raw';
import type { Contract } from '../src/verify';
import supportYaml from '../support.yaml?raw';

type Mapping = {
  folders: string[];
  /** src-v2 slot → contract slot; null: same name, different part. */
  slots?: Record<string, string | null>;
  open?: string;
  notes?: string[];
};

const contract = (parse(supportYaml) as { components: Contract })
  .components;
const mappings = (
  parse(srcV2Yaml) as { components: Record<string, Mapping> }
).components;

const examples = import.meta.glob<Record<string, ComponentType>>(
  '../../../src-v2/components/**/examples/*.tsx',
);
const folderOf = (path: string) =>
  path.match(/src-v2\/components\/(.+)\/examples\//)![1];

// data-slot itself; Base UI's internal markers and the transition markers it
// sets only while an animation runs; test IDs from the examples.
const IGNORED =
  /^data-(slot|base-ui-.*|rootownerid|starting-style|ending-style|testid)$/;

/** slot → data-* name → values seen. */
type Inventory = Map<string, Map<string, Set<string>>>;

function collect(inventory: Inventory) {
  for (const el of document.querySelectorAll('[data-slot]')) {
    const slot = el.getAttribute('data-slot')!;
    const attrs =
      inventory.get(slot) ?? new Map<string, Set<string>>();
    inventory.set(slot, attrs);
    for (const { name, value } of el.attributes) {
      if (!name.startsWith('data-') || IGNORED.test(name)) continue;
      const values = attrs.get(name) ?? new Set<string>();
      attrs.set(name, values);
      values.add(value);
    }
  }
}

const POPUP_TRIGGERS =
  '[aria-haspopup]:not([aria-expanded="true"]), [data-slot$="-trigger"]';
const isDisabled = (el: Element) =>
  el.matches(':disabled, [aria-disabled="true"], [data-disabled]');
const settle = (ms = 50) => new Promise((r) => setTimeout(r, ms));

/** Opens one trigger, records what appears, then closes it again. */
async function open(el: Element, inventory: Inventory) {
  if (!el.isConnected || isDisabled(el)) return;
  const tooltip = el.getAttribute('data-slot') === 'tooltip-trigger';
  if (tooltip) await userEvent.hover(el);
  else await userEvent.click(el);
  // Tooltips open after a hover delay; other popups mount right away.
  await settle(tooltip ? 800 : 100);
  collect(inventory);
  if (tooltip) await userEvent.unhover(el);
  else await userEvent.keyboard('{Escape}');
  await settle();
}

async function inventoryOf(name: string, mapping: Mapping) {
  const inventory: Inventory = new Map();
  const paths = Object.keys(examples)
    .filter((path) => mapping.folders.includes(folderOf(path)))
    .sort();
  for (const path of paths) {
    for (const Example of Object.values(await examples[path]())) {
      // As visual/fixtures.test.tsx: run delayed UI such as
      // AvatarFallback delay={300}, then interact in real time.
      vi.useFakeTimers({
        toFake: ['setTimeout', 'clearTimeout'],
      });
      const view = await render(<Example />);
      await vi.advanceTimersByTimeAsync(1000);
      vi.useRealTimers();
      collect(inventory);
      const targets = [
        ...document.querySelectorAll(POPUP_TRIGGERS),
        ...(mapping.open
          ? document.querySelectorAll(mapping.open)
          : []),
      ];
      for (const target of new Set(targets))
        await open(target, inventory);
      await view.unmount();
      document.body.replaceChildren();
    }
  }
  return { inventory, examples: paths.length, component: name };
}

const results = new Map<
  string,
  Awaited<ReturnType<typeof inventoryOf>>
>();

describe('src-v2 slots', () => {
  for (const [name, mapping] of Object.entries(mappings)) {
    test(name, async () => {
      expect(
        contract[name],
        'a component in support.yaml',
      ).toBeDefined();
      const result = await inventoryOf(name, mapping);
      results.set(name, result);
      const slots = contract[name].slots;
      for (const [own, target] of Object.entries(
        mapping.slots ?? {},
      )) {
        expect(slots, `${own} → ${target}`).toContain(target ?? own);
        expect(
          result.inventory.has(own),
          `${own} renders in src-v2`,
        ).toBe(true);
      }
    });
  }

  // Runs last, after every component above has rendered.
  test('table', async () => {
    expect(results.size, 'every component rendered').toBe(
      Object.keys(mappings).length,
    );
    await expect(report()).toMatchFileSnapshot(
      './__snapshots__/src-v2-slots.md',
    );
  });
});

/** `data-x=a/b` for a few values, `data-x` for a flag or many values. */
function attrList(
  attrs: Map<string, Set<string>> | undefined,
  names: string[],
) {
  return names
    .filter((name) => attrs?.has(name))
    .map((name) => {
      const values = [...attrs!.get(name)!].filter(Boolean).sort();
      return values.length && values.length <= 12
        ? `${name}=${values.join('/')}`
        : name;
    })
    .join(' ');
}

// The data-* names the contract uses anywhere. Other src-v2 attributes are
// runtime state (data-open, data-checked…) and left out of the table.
const VOCABULARY = [
  ...new Set(
    Object.values(contract).flatMap(({ attributes }) =>
      Object.keys(attributes ?? {}),
    ),
  ),
].sort();

/**
 * The differences between the contract and src-v2, one row per part that
 * differs: renamed, missing on either side, or rendering the contract's data-*
 * differently. Parts that match are only counted.
 */
function report() {
  const summary: string[] = [];
  const sections: string[] = [];
  for (const [name, { inventory, examples }] of results) {
    const component = contract[name];
    const mapping = mappings[name];
    const aliases = mapping.slots ?? {};
    // contract slot → the src-v2 slots that render it.
    const owners = new Map<string, string[]>();
    for (const slot of component.slots)
      if (inventory.has(slot) && aliases[slot] !== null)
        owners.set(slot, [slot]);
    for (const [own, target] of Object.entries(aliases))
      if (target)
        owners.set(target, [...(owners.get(target) ?? []), own]);
    const prefixes = mapping.folders.map((f) => f.split('/').pop()!);
    const rows: string[] = [];
    const counts = { same: 0, renamed: 0, missing: 0 };
    for (const slot of component.slots) {
      const own = owners.get(slot) ?? [];
      const declared = Object.entries(
        component.attributes ?? {},
      ).filter(([, attr]) => attr.on === slot);
      const contractAttrs = declared
        .map(([attr, { values }]) => {
          const named = values.filter(Boolean);
          return named.length ? `${attr}=${named.join('/')}` : attr;
        })
        .join(' ');
      // Each contract value must render on the src-v2 part too.
      const attrsMatch = declared.every(([attr, { values }]) =>
        own.some((o) => {
          const seen = inventory.get(o)?.get(attr);
          return (
            seen && values.filter(Boolean).every((v) => seen.has(v))
          );
        }),
      );
      if (!own.length) counts.missing++;
      else if (own.includes(slot)) counts.same++;
      else counts.renamed++;
      if (own.length === 1 && own[0] === slot && attrsMatch) continue;
      const ownAttrs = own.map(
        (o) => attrList(inventory.get(o), VOCABULARY) || '—',
      );
      rows.push(
        `| ${slot} | ${contractAttrs || '—'} | ${own.join('<br>') || '—'} | ${ownAttrs.join('<br>')} |`,
      );
    }
    // src-v2 parts of this component the contract doesn't have.
    const shown = new Set([...owners.values()].flat());
    const extra = [...inventory.keys()]
      .filter(
        (slot) =>
          !shown.has(slot) &&
          prefixes.some(
            (p) => slot === p || slot.startsWith(`${p}-`),
          ),
      )
      .sort();
    for (const slot of extra)
      rows.push(
        `| — | | ${slot} | ${attrList(inventory.get(slot), VOCABULARY) || '—'} |`,
      );
    summary.push(
      `| ${name} | ${mapping.folders.join(', ') || '—'} | ${examples} | ${counts.same} | ${counts.renamed} | ${counts.missing} | ${extra.length} |`,
    );
    if (!rows.length) continue;
    sections.push(
      `## ${name}`,
      '',
      ...(mapping.notes ?? []).map((note) => `- ${note}`),
      ...(mapping.notes?.length ? [''] : []),
      '| contract | contract data-* | src-v2 | src-v2 data-* |',
      '| --- | --- | --- | --- |',
      ...rows,
      '',
    );
  }
  return [
    '# src-v2 slots vs contract',
    '',
    "Generated by test/src-v2-slots.test.tsx from support.yaml, src-v2.yaml and the src-v2 docs examples (opened where they have popups). The summary counts every contract part; the sections below list only the parts that differ: renamed, missing on either side, or not rendering the contract's data-* values. The src-v2 data-* column shows only attribute names the contract uses somewhere; `—` means none.",
    '',
    '| component | src-v2 folders | examples | same name | renamed | missing in src-v2 | only in src-v2 |',
    '| --- | --- | --- | --- | --- | --- | --- |',
    ...summary,
    '',
    ...sections,
  ].join('\n');
}
