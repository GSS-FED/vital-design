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
