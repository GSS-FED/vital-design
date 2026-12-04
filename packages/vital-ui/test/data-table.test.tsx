/*
 * The Grid (data-table) primitive, bound with @ui-sdk/react and
 * @ui-sdk/svelte (test/bindings/data-table-*): the same fixture in both
 * frameworks must write the contract's slots and behave the same from the
 * keyboard and the pointer.
 */
import type {
  DataTableOptions,
  DataTableSort,
} from '@fed/vital-ui/primitives';
import '@fed/vital-ui/styles.css';
import '@fed/vital-ui/tokens.css';
import type { Component } from 'svelte';
import { describe, expect, test, vi } from 'vitest';
import { render as renderReact } from 'vitest-browser-react';
import { render as renderSvelte } from 'vitest-browser-svelte';
import { userEvent } from 'vitest/browser';
import { parse } from 'yaml';
import { type Contract, checkAttributes } from '../src/verify';
import supportYaml from '../support.yaml?raw';
import { MembersGrid } from './fixtures/MembersGrid';
import MembersGridSvelte from './fixtures/MembersGrid.svelte';

const contract = (parse(supportYaml) as { components: Contract })
  .components;

const host = () => {
  const el = document.createElement('div');
  document.body.append(el);
  return el;
};

const runtimes: Record<string, () => Promise<HTMLElement>> = {
  react: async () => {
    const root = host();
    await renderReact(<MembersGrid />, { container: root });
    return root;
  },
  svelte: async () => {
    const root = host();
    await renderSvelte(MembersGridSvelte as Component, {
      target: root,
    });
    return root;
  },
};

/** The body cell at a data row and column. */
const cellAt = (root: HTMLElement, row: number, col: number) =>
  root.querySelectorAll('tbody tr')[row].querySelectorAll('td')[col];

/** The element that holds a cell's place in the grid: its control, or the cell. */
const stopAt = (root: HTMLElement, row: number, col: number) => {
  const cell = cellAt(root, row, col);
  return (cell.querySelector('button') ?? cell) as HTMLElement;
};

const headOf = (root: HTMLElement, label: string) =>
  [
    ...root.querySelectorAll<HTMLElement>('[data-slot="table-head"]'),
  ].find((head) => head.textContent?.trim() === label)!;

const sortButtonOf = (root: HTMLElement, label: string) =>
  headOf(root, label).querySelector<HTMLElement>(
    '[data-slot="data-table-column-header"]',
  )!;

const displayAt = (root: HTMLElement, row: number) =>
  cellAt(root, row, 1).querySelector(
    '[data-slot="editable-display"]',
  );

describe.each(Object.keys(runtimes))(
  'data-table primitive (%s)',
  (runtime) => {
    const mount = runtimes[runtime];

    test('writes the contract slots, with one Tab stop in the body', async () => {
      const root = await mount();
      const table = root.querySelector('table')!;
      expect(table).toHaveAttribute('data-slot', 'table');
      expect(table).toHaveAttribute('data-variant', 'grid');
      expect(table).toHaveAttribute('role', 'grid');
      expect(
        root.querySelectorAll(
          '[data-slot="data-table-column-header"]',
        ),
      ).toHaveLength(2);
      expect(
        root.querySelectorAll(
          '[data-slot="data-table-resize-handle"]',
        ),
      ).toHaveLength(1);
      expect(displayAt(root, 0)).toHaveTextContent('林佳穎');
      // The ⋯ control keeps its own Button slot.
      expect(stopAt(root, 0, 3)).toHaveAttribute(
        'data-slot',
        'button',
      );
      // The part keys don't become element ids.
      expect(root.querySelectorAll('[id]')).toHaveLength(0);
      expect(checkAttributes(root, contract).issues).toEqual([]);

      const stops = root.querySelectorAll('tbody [tabindex="0"]');
      expect(stops).toHaveLength(1);
      expect(stops[0]).toBe(stopAt(root, 0, 0));
    });

    test('arrow keys move between cells and controls', async () => {
      const root = await mount();
      stopAt(root, 0, 0).focus();

      await userEvent.keyboard('{ArrowRight}');
      expect(cellAt(root, 0, 1)).toHaveFocus();
      await userEvent.keyboard('{ArrowRight}{ArrowRight}');
      expect(stopAt(root, 0, 3)).toHaveFocus();
      await userEvent.keyboard('{ArrowDown}');
      expect(stopAt(root, 1, 3)).toHaveFocus();
      await userEvent.keyboard('{Home}');
      expect(stopAt(root, 1, 0)).toHaveFocus();

      // The Tab stop followed focus.
      const stops = root.querySelectorAll('tbody [tabindex="0"]');
      expect(stops).toHaveLength(1);
      expect(stops[0]).toBe(stopAt(root, 1, 0));
    });

    test('edits a cell in place: Enter saves and moves down, Escape cancels', async () => {
      const root = await mount();
      const cell = cellAt(root, 1, 1);
      await userEvent.click(cell);
      expect(cell).toHaveFocus();

      await userEvent.keyboard('{Enter}');
      const input = cell.querySelector<HTMLInputElement>(
        '[data-slot="editable-input"]',
      )!;
      expect(input).toHaveValue('王大明');
      expect(input).toHaveFocus();

      // Empty text isn't saved: the editor stays open.
      await userEvent.fill(input, ' ');
      await userEvent.keyboard('{Enter}');
      expect(
        cell.querySelector('[data-slot="editable-input"]'),
      ).not.toBeNull();

      await userEvent.fill(input, '王小明');
      await userEvent.keyboard('{Enter}');
      await vi.waitFor(() =>
        expect(displayAt(root, 1)).toHaveTextContent('王小明'),
      );
      expect(cellAt(root, 2, 1)).toHaveFocus();

      // Typing starts a replacement; Escape puts the value back.
      await userEvent.keyboard('X');
      expect(
        cellAt(root, 2, 1).querySelector(
          '[data-slot="editable-input"]',
        ),
      ).toHaveValue('X');
      await userEvent.keyboard('{Escape}');
      await vi.waitFor(() =>
        expect(displayAt(root, 2)).toHaveTextContent('陳怡君'),
      );
      expect(cellAt(root, 2, 1)).toHaveFocus();
    });

    test('a column header sorts ascending, descending, then not at all', async () => {
      const root = await mount();
      const head = headOf(root, '姓名');
      const button = sortButtonOf(root, '姓名');

      await userEvent.click(button);
      expect(button).toHaveAttribute('data-sort', 'asc');
      expect(head).toHaveAttribute('aria-sort', 'ascending');

      await userEvent.click(button);
      expect(button).toHaveAttribute('data-sort', 'desc');
      expect(head).toHaveAttribute('aria-sort', 'descending');

      // Another column takes the sort over.
      const other = sortButtonOf(root, '加入日期');
      await userEvent.click(other);
      expect(other).toHaveAttribute('data-sort', 'asc');
      expect(button).not.toHaveAttribute('data-sort');
      expect(head).not.toHaveAttribute('aria-sort');

      await userEvent.click(other);
      await userEvent.click(other);
      expect(other).not.toHaveAttribute('data-sort');
    });

    test('row checkboxes select rows; the header checkbox selects all or none', async () => {
      const root = await mount();
      const all = root.querySelector<HTMLElement>(
        'thead [data-slot="checkbox"]',
      )!;
      const rows = [
        ...root.querySelectorAll<HTMLElement>('tbody tr'),
      ];

      await userEvent.click(stopAt(root, 0, 0));
      expect(rows[0]).toHaveAttribute('data-selected');
      expect(rows[0]).toHaveAttribute('aria-selected', 'true');
      expect(stopAt(root, 0, 0)).toHaveAttribute(
        'aria-checked',
        'true',
      );
      expect(
        stopAt(root, 0, 0).querySelector(
          '[data-slot="checkbox-indicator"]',
        ),
      ).not.toBeNull();
      expect(all).toHaveAttribute('aria-checked', 'mixed');
      expect(
        all.querySelector('[data-slot="checkbox-indicator"]'),
      ).toHaveAttribute('data-indeterminate');

      // Space on a focused checkbox, as the keyboard does.
      stopAt(root, 1, 0).focus();
      await userEvent.keyboard(' ');
      expect(rows[1]).toHaveAttribute('data-selected');

      await userEvent.click(all);
      expect(all).toHaveAttribute('aria-checked', 'true');
      for (const row of rows)
        expect(row).toHaveAttribute('data-selected');

      await userEvent.click(all);
      expect(all).toHaveAttribute('aria-checked', 'false');
      expect(
        all.querySelector('[data-slot="checkbox-indicator"]'),
      ).toBeNull();
      for (const row of rows)
        expect(row).not.toHaveAttribute('data-selected');
    });

    test('the resize handle resizes its column by key and by drag', async () => {
      const root = await mount();
      const head = headOf(root, '姓名');
      const handle = head.querySelector<HTMLElement>(
        '[data-slot="data-table-resize-handle"]',
      )!;

      const start = head.getBoundingClientRect().width;
      handle.focus();
      await userEvent.keyboard('{ArrowRight}');
      expect(head).toHaveStyle({
        width: `${Math.round(start + 16)}px`,
      });
      expect(handle).toHaveAttribute(
        'aria-valuenow',
        String(Math.round(start + 16)),
      );

      const before = head.getBoundingClientRect().width;
      const x = handle.getBoundingClientRect().left;
      handle.dispatchEvent(
        new PointerEvent('pointerdown', {
          bubbles: true,
          button: 0,
          clientX: x,
        }),
      );
      await vi.waitFor(() =>
        expect(handle).toHaveAttribute('data-resizing'),
      );
      window.dispatchEvent(
        new PointerEvent('pointermove', { clientX: x + 40 }),
      );
      window.dispatchEvent(
        new PointerEvent('pointerup', { clientX: x + 40 }),
      );
      await vi.waitFor(() =>
        expect(handle).not.toHaveAttribute('data-resizing'),
      );
      expect(head).toHaveStyle({
        width: `${Math.round(before + 40)}px`,
      });

      // Never narrower than minColumnWidth (80).
      for (let i = 0; i < 30; i++)
        await userEvent.keyboard('{ArrowLeft}');
      expect(head).toHaveStyle({ width: '80px' });
    });
  },
);

test('reports sort, selection and width changes with their reasons', async () => {
  const onSortChange =
    vi.fn<NonNullable<DataTableOptions['onSortChange']>>();
  const onSelectedChange =
    vi.fn<NonNullable<DataTableOptions['onSelectedChange']>>();
  const onWidthsChange =
    vi.fn<NonNullable<DataTableOptions['onWidthsChange']>>();
  const root = host();
  await renderReact(
    <MembersGrid
      onSortChange={onSortChange}
      onSelectedChange={onSelectedChange}
      onWidthsChange={onWidthsChange}
    />,
    { container: root },
  );

  await userEvent.click(sortButtonOf(root, '姓名'));
  const [sort, sortDetails] = onSortChange.mock.lastCall!;
  expect(sort).toEqual<DataTableSort>({
    column: 'name',
    direction: 'asc',
  });
  expect(sortDetails.reason).toBe('header-press');

  await userEvent.click(stopAt(root, 2, 0));
  const [selected, selectedDetails] = onSelectedChange.mock.lastCall!;
  expect(selected).toEqual(['chen']);
  expect(selectedDetails.reason).toBe('item-press');

  root
    .querySelector<HTMLElement>(
      '[data-slot="data-table-resize-handle"]',
    )!
    .focus();
  await userEvent.keyboard('{ArrowRight}');
  const [widths, widthsDetails] = onWidthsChange.mock.lastCall!;
  expect(Object.keys(widths)).toEqual(['name']);
  expect(widthsDetails.reason).toBe('keyboard');
});
