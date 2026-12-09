/*
 * The component pages (demo/components, one plain HTML page per component):
 * every VD data-* value on a page must be one support.yaml allows, and every
 * slot and data-* value the component declares must appear on its page.
 * gallery.ts runs the same checks when the page is opened.
 *
 * Each page's styles are pinned in __snapshots__/components/<name>.txt, one
 * line per part, so a @ui-sdk upgrade or a contract CSS change shows up as a
 * reviewable diff. After an intended change, update them with
 * `pnpm exec vitest run test/components.test.ts -u`.
 */
import { describe, expect, onTestFinished, test } from 'vitest';
import { page as screen, userEvent } from 'vitest/browser';
import { parse } from 'yaml';
import '../demo/components/gallery.css';
import {
  type Contract,
  checkAttributes,
  contractSlots,
  slotStyles,
  uncovered,
} from '../src/verify';
import supportYaml from '../support.yaml?raw';
import { snapshotOf } from './style-snapshot';

const contract = (parse(supportYaml) as { components: Contract })
  .components;
const slots = contractSlots(contract);

const pages = Object.entries(
  import.meta.glob<string>('../demo/components/*.html', {
    query: '?raw',
    import: 'default',
    eager: true,
  }),
)
  .map(
    ([, html]) =>
      new DOMParser().parseFromString(html, 'text/html').body,
  )
  .filter((body) => body.dataset.component);

// Measure end states, not a transition caught halfway.
const still = document.createElement('style');
still.textContent =
  '*, *::before, *::after { transition: none !important; animation: none !important; }';
document.head.append(still);

const settle = () =>
  new Promise((resolve) => setTimeout(resolve, 300));

describe('component pages', () => {
  test('uncovered() lists the slots and values a page leaves out', () => {
    const root = document.createElement('div');
    root.innerHTML =
      '<table data-slot="table" data-variant="grid"><tr><td data-slot="table-cell" data-pinned="left" data-editable></td></tr></table>';
    expect(uncovered(root, contract['data-table'])).toEqual([
      'data-table-column-header',
      'data-table-resize-handle',
      'data-table-group-row',
      'data-table-add-row',
      'editable-display',
      'editable-input',
      'popover-edit-trigger',
      'table-cell[data-pinned="right"]',
      'data-table-column-header[data-sort="asc"]',
      'data-table-column-header[data-sort="desc"]',
      'data-table-resize-handle[data-resizing=""]',
      'data-table-group-row[data-depth="0"]',
    ]);
  });

  for (const body of pages) {
    const name = body.dataset.component!;
    test(`${name}: allowed values, every slot and value shown`, async () => {
      expect(Object.keys(contract)).toContain(name);
      const host = document.createElement('div');
      host.innerHTML = body.innerHTML;
      // No hover styles from wherever an earlier test left the pointer.
      host.style.pointerEvents = 'none';
      document.body.append(host);
      // Match gallery.ts: HTML cannot set the native indeterminate property.
      for (const input of host.querySelectorAll<HTMLInputElement>(
        'input[type="checkbox"][data-indeterminate]',
      ))
        input.indeterminate = true;
      // Even when the test fails, or the page shifts every later page.
      onTestFinished(() => host.remove());
      await settle();

      expect(
        checkAttributes(host, contract, { strict: true }).issues,
      ).toEqual([]);
      expect(uncovered(host, contract[name])).toEqual([]);
      await expect(
        snapshotOf(slotStyles(host, slots)),
      ).toMatchFileSnapshot(`./__snapshots__/components/${name}.txt`);
    });
  }
});

test.each(['combobox', 'autocomplete'])(
  '%s: fallback hover yields to pressed and runtime highlight',
  async (name) => {
    const host = document.createElement('div');
    host.innerHTML = `<div data-slot="${name}-list">
      <div data-slot="${name}-item">One</div>
      <div data-slot="${name}-item">Two</div>
    </div>`;
    document.body.append(host);
    onTestFinished(() => host.remove());
    const [one, two] = host.querySelectorAll<HTMLElement>(
      `[data-slot="${name}-item"]`,
    );
    const target = screen.getByText('Two', { exact: true });
    expect(getComputedStyle(two).backgroundColor).toBe(
      'rgba(0, 0, 0, 0)',
    );
    await userEvent.hover(target);
    expect(getComputedStyle(two).backgroundColor).toBe(
      'rgba(35, 35, 50, 0.03)',
    );
    let pressed = '';
    two.addEventListener('mousedown', () => {
      pressed = getComputedStyle(two).backgroundColor;
    });
    await userEvent.click(target);
    expect(pressed).toBe('rgba(35, 35, 50, 0.08)');

    one.dataset.highlighted = '';
    expect(getComputedStyle(one).backgroundColor).toBe(
      'rgba(35, 35, 50, 0.03)',
    );
    expect(getComputedStyle(two).backgroundColor).toBe(
      'rgba(0, 0, 0, 0)',
    );
    await userEvent.click(target);
    expect(pressed).toBe('rgba(35, 35, 50, 0.08)');
  },
);

test('native select: disabled placeholder and scoped dark scheme', () => {
  const host = document.createElement('div');
  host.innerHTML = `<select data-slot="native-select">
    <option value="">Choose</option><option value="taipei">Taipei</option>
  </select><input>`;
  document.body.append(host);
  onTestFinished(() => host.remove());
  const select = host.querySelector('select')!;
  expect(getComputedStyle(select).color).toBe(
    'rgba(35, 35, 50, 0.25)',
  );
  select.disabled = true;
  expect(getComputedStyle(select).color).toBe(
    'rgba(35, 35, 50, 0.4)',
  );
  select.value = 'taipei';
  expect(getComputedStyle(select).color).toBe(
    'rgba(35, 35, 50, 0.4)',
  );
  select.disabled = false;
  expect(getComputedStyle(select).colorScheme).toBe('normal');
  host.classList.add('dark');
  expect(getComputedStyle(select).colorScheme).toBe('dark');
  expect(
    getComputedStyle(host.querySelector('input')!).colorScheme,
  ).toBe('normal');
});
