// How a React consumer binds Vittal Design's Grid primitive: Vital UI ships
// the primitive and the styles; the framework binding comes from @ui-sdk.
import { dataTable } from '@fed/vital-ui/primitives';
import {
  type PartProps,
  createParts,
  usePart,
} from '@ui-sdk/react/primitive';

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

type Cell = { row: number; col: number };

/** A body cell; `editable` cells edit in place, `control` cells hand focus to a DataTableControl. */
export function DataTableCell({
  row,
  col,
  editable,
  control,
  ...props
}: Cell & { editable?: boolean; control?: boolean } & PartProps<
    'td',
    { editing: boolean }
  >) {
  return usePart(
    dataTable,
    'cell',
    { value: `${row}:${col}`, row, col, editable, control },
    props,
    'td',
  );
}

/** The control that takes the grid's focus in place of its cell. */
export function DataTableControl({
  row,
  col,
  ...props
}: Cell & PartProps<'button'>) {
  return usePart(
    dataTable,
    'control',
    { value: `${row}:${col}`, row, col },
    props,
    'button',
  );
}
