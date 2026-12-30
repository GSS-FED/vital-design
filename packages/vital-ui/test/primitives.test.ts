/*
 * Vittal Design's primitives on their own, with @ui-sdk/core/testing: no
 * framework, markup whose tags are the primitive's slots. `mount` records
 * every change with its reason and input source, and `checkDirection`
 * compares the arrow keys in left-to-right and right-to-left text.
 * primitives.node.test.ts checks the server render. The framework bindings
 * are tested in data-table.test.tsx and cross-framework.test.tsx.
 */
import { checkDirection, mount } from '@ui-sdk/core/testing';
import { describe, expect, test, vi } from 'vitest';
import { type DataTableOptions, dataTable } from '../src/primitives';
import { grid } from './fixtures/data-table-markup';

const options = (more: Partial<DataTableOptions> = {}) =>
  ({
    rowIds: ['a', 'b'],
    cols: 3,
    selectable: true,
    ...more,
  }) as DataTableOptions;

describe('dataTable', () => {
  test('a controlled selection reports the change and waits for the app', async () => {
    const onSelectedChange =
      vi.fn<NonNullable<DataTableOptions['onSelectedChange']>>();
    const view = mount(
      dataTable,
      options({ selected: ['a'], onSelectedChange }),
      grid,
    );
    try {
      await view.click(view.part('select', 'b')!);
      expect(onSelectedChange).toHaveBeenCalledTimes(1);
      const [selected, details] = onSelectedChange.mock.lastCall!;
      expect(selected).toEqual(['a', 'b']);
      expect(details.reason).toBe('item-press');
      // Controlled: nothing changes until the app passes `selected` back.
      expect(view.state.selected).toEqual(['a']);
      expect(view.part('select', 'b')).toHaveAttribute(
        'aria-checked',
        'false',
      );
      expect(view.part('select-all')).toHaveAttribute(
        'aria-checked',
        'mixed',
      );
    } finally {
      view.unmount();
    }
  });

  test('controlled widths report the new width and keep the app’s', async () => {
    const onWidthsChange =
      vi.fn<NonNullable<DataTableOptions['onWidthsChange']>>();
    const view = mount(
      dataTable,
      options({ widths: { name: 120 }, onWidthsChange }),
      grid,
    );
    try {
      const handle = view.part('resize-handle', 'name')!;
      handle.focus();
      await view.keys('ArrowRight');
      expect(onWidthsChange.mock.lastCall![0]).toEqual({ name: 136 });
      expect(onWidthsChange.mock.lastCall![1].reason).toBe(
        'keyboard',
      );
      expect(handle).toHaveAttribute('aria-valuenow', '120');
      expect(view.part('head', 'name')).toHaveStyle({
        width: '120px',
      });
    } finally {
      view.unmount();
    }
  });

  test('changes say what caused them: a header press by mouse or by key', async () => {
    const view = mount(dataTable, options(), grid);
    try {
      const header = view.part('column-header', 'name')!;
      await view.click(header);
      expect(view.state.sort).toEqual({
        column: 'name',
        direction: 'asc',
      });
      expect(view.changes.at(-1)).toMatchObject({
        key: 'sort',
        reason: 'header-press',
        source: 'mouse',
      });

      header.focus();
      await view.keys('Enter');
      expect(view.state.sort).toEqual({
        column: 'name',
        direction: 'desc',
      });
      expect(view.changes.at(-1)).toMatchObject({
        key: 'sort',
        reason: 'header-press',
        source: 'keyboard',
      });
    } finally {
      view.unmount();
    }
  });

  test('one Tab stop: Tab enters at the first cell, arrows move, Tab leaves', async () => {
    const view = mount(dataTable, options(), grid);
    try {
      // The header's sort button and resize handle come first.
      await view.keys('Tab', 'Tab', 'Tab', 'Tab');
      expect(view.part('select', 'a')).toHaveFocus();
      await view.keys('ArrowRight', 'ArrowDown');
      expect(view.part('cell', '1:1')).toHaveFocus();
      expect(view.state.active).toEqual({ row: 1, col: 1 });
      await view.keys('Shift+Tab');
      expect(view.part('cell', '1:1')).not.toHaveFocus();
      await view.keys('Tab');
      expect(view.part('cell', '1:1')).toHaveFocus();
    } finally {
      view.unmount();
    }
  });

  test('Left and Right follow the text direction', async () => {
    // Only the body, so the first Tab lands in the grid, not on a header.
    const cells = (row: number) =>
      [0, 1, 2]
        .map(
          (col) =>
            `<cell as="td" value="${row}:${col}" row="${row}" col="${col}">${'AB'[row]}${col}</cell>`,
        )
        .join('');
    await checkDirection(
      dataTable,
      options(),
      `<root as="table" aria-label="Members"><tbody><row as="tr" value="a">${cells(0)}</row><row as="tr" value="b">${cells(1)}</row></tbody></root>`,
    );
  });
});
