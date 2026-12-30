/*
 * Vittal Design's primitives render the same on the server: creating them and
 * their parts' attributes, state and presence read no browser globals,
 * clock or randomness (@ui-sdk/core/testing's checkServer). Runs in Node,
 * where checkServer can hide `window` and `document`.
 */
import { checkServer } from '@ui-sdk/core/testing';
import { expect, test } from 'vitest';
import { dataTable, splitButton } from '../src/primitives';
import { grid } from './fixtures/data-table-markup';

test('dataTable', () => {
  const html = checkServer(
    dataTable,
    {
      rowIds: ['a', 'b'],
      cols: 3,
      selectable: true,
      selected: ['a'],
    },
    grid,
  );
  expect(html).toContain('data-slot="table"');
  expect(html).toContain('data-slot="data-table-column-header"');
});

test('splitButton', () => {
  const html = checkServer(
    splitButton,
    { theme: 'primary' },
    '<root><action>Publish</action><separator></separator><trigger aria-label="More"></trigger></root>',
  );
  expect(html).toContain('data-slot="split-button-trigger"');
});
