// How a Svelte consumer binds Vittal Design's Grid primitive: Vital UI ships
// the primitive and the styles; the framework binding comes from @ui-sdk.
// Cells and controls are keyed by row and column, so they are small
// components of their own (data-table-svelte/).
import { dataTable } from '@fed/vital-ui/primitives';
import { createParts } from '@ui-sdk/svelte/primitive';

const parts = createParts(dataTable, {
  root: 'table',
  head: 'th',
  'column-header': 'button',
  'resize-handle': 'span',
  row: 'tr',
  display: 'span',
  editor: 'input',
  'select-all': 'button',
  'select-all-indicator': 'span',
  select: 'button',
  'select-indicator': 'span',
});

export const DataTable = parts.Root;
export const DataTableHead = parts.Head;
export const DataTableColumnHeader = parts.ColumnHeader;
export const DataTableResizeHandle = parts.ResizeHandle;
export const DataTableRow = parts.Row;
export const DataTableDisplay = parts.Display;
export const DataTableEditor = parts.Editor;
export const DataTableSelectAll = parts.SelectAll;
export const DataTableSelectAllIndicator = parts.SelectAllIndicator;
export const DataTableSelect = parts.Select;
export const DataTableSelectIndicator = parts.SelectIndicator;
export { default as DataTableCell } from './data-table-svelte/DataTableCell.svelte';
export { default as DataTableControl } from './data-table-svelte/DataTableControl.svelte';
