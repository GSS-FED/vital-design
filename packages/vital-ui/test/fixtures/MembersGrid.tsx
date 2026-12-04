// A Grid of team members bound with the React binding of the data-table
// primitive, for test/data-table.test.tsx.
import type {
  DataTableOptions,
  DataTableSort,
} from '@fed/vital-ui/primitives';
import { useState } from 'react';
import {
  DataTable,
  DataTableCell,
  DataTableColumnHeader,
  DataTableControl,
  DataTableDisplay,
  DataTableEditor,
  DataTableHead,
  DataTableResizeHandle,
  DataTableRow,
  DataTableSelect,
  DataTableSelectAll,
  DataTableSelectAllIndicator,
  DataTableSelectIndicator,
} from '../bindings/data-table-react';

const ids = ['lin', 'wang', 'chen'];
const joined = ['2024/03/18', '2025/01/06', '2025/06/23'];

export function MembersGrid({
  onSortChange,
  onSelectedChange,
  onWidthsChange,
}: Pick<
  DataTableOptions,
  'onSortChange' | 'onSelectedChange' | 'onWidthsChange'
>) {
  const [names, setNames] = useState(['林佳穎', '王大明', '陳怡君']);
  const [sort, setSort] = useState<DataTableSort>(null);
  return (
    <div data-slot="table-container">
      <DataTable
        rowIds={ids}
        cols={4}
        selectable
        sort={sort}
        onSortChange={(next, details) => {
          setSort(next);
          onSortChange?.(next, details);
        }}
        onSelectedChange={onSelectedChange}
        onWidthsChange={onWidthsChange}
        cellValue={(row) => names[row]}
        onCellCommit={(row, _col, text) => {
          if (!text.trim()) return false;
          setNames((current) =>
            current.map((name, i) => (i === row ? text : name)),
          );
        }}
        aria-label="團隊成員"
      >
        <thead data-slot="table-header">
          <tr data-slot="table-row">
            <DataTableHead value="select" data-pinned="left">
              <DataTableSelectAll aria-label="全選成員">
                <DataTableSelectAllIndicator />
              </DataTableSelectAll>
            </DataTableHead>
            <DataTableHead value="name">
              <DataTableColumnHeader value="name">
                姓名
              </DataTableColumnHeader>
              <DataTableResizeHandle
                value="name"
                aria-label="調整姓名欄寬"
              />
            </DataTableHead>
            <DataTableHead value="joined">
              <DataTableColumnHeader value="joined">
                加入日期
              </DataTableColumnHeader>
            </DataTableHead>
            <DataTableHead
              value="actions"
              data-pinned="right"
              aria-label="操作"
            />
          </tr>
        </thead>
        <tbody data-slot="table-body">
          {ids.map((id, row) => (
            <DataTableRow key={id} value={id}>
              <DataTableCell
                row={row}
                col={0}
                control
                data-pinned="left"
              >
                <DataTableSelect
                  value={id}
                  row={row}
                  col={0}
                  aria-label={`選取 ${names[row]}`}
                >
                  <DataTableSelectIndicator value={id} />
                </DataTableSelect>
              </DataTableCell>
              <DataTableCell row={row} col={1} editable>
                {({ editing }) =>
                  editing ? (
                    <DataTableEditor aria-label="姓名" />
                  ) : (
                    <DataTableDisplay>{names[row]}</DataTableDisplay>
                  )
                }
              </DataTableCell>
              <DataTableCell row={row} col={2}>
                {joined[row]}
              </DataTableCell>
              <DataTableCell
                row={row}
                col={3}
                control
                data-pinned="right"
              >
                <DataTableControl
                  row={row}
                  col={3}
                  type="button"
                  data-slot="button"
                  data-variant="text"
                  data-size="icon-lg"
                  aria-label={`${names[row]} 的更多操作`}
                />
              </DataTableCell>
            </DataTableRow>
          ))}
        </tbody>
      </DataTable>
    </div>
  );
}
