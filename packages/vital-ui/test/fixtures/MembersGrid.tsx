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

const people: Record<string, { name: string; joined: string }> = {
  lin: { name: '林佳穎', joined: '2024/03/18' },
  wang: { name: '王大明', joined: '2025/01/06' },
  chen: { name: '陳怡君', joined: '2025/06/23' },
};

export function MembersGrid({
  ids = Object.keys(people),
  defaultSelected,
  onSortChange,
  onSelectedChange,
  onWidthsChange,
}: {
  /** The members on show, in order: a subset of lin, wang and chen. */
  ids?: string[];
} & Pick<
  DataTableOptions,
  | 'defaultSelected'
  | 'onSortChange'
  | 'onSelectedChange'
  | 'onWidthsChange'
>) {
  const [names, setNames] = useState(
    Object.fromEntries(
      Object.entries(people).map(([id, { name }]) => [id, name]),
    ),
  );
  const joined = (id: string) => people[id].joined;
  const [sort, setSort] = useState<DataTableSort>(null);
  return (
    <div data-slot="table-container">
      <DataTable
        rowIds={ids}
        cols={4}
        selectable
        defaultSelected={defaultSelected}
        sort={sort}
        onSortChange={(next, details) => {
          setSort(next);
          onSortChange?.(next, details);
        }}
        onSelectedChange={onSelectedChange}
        onWidthsChange={onWidthsChange}
        cellValue={(row) => names[ids[row]]}
        onCellCommit={(row, _col, text) => {
          if (!text.trim()) return false;
          setNames((current) => ({ ...current, [ids[row]]: text }));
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
                  aria-label={`選取 ${names[id]}`}
                >
                  <DataTableSelectIndicator value={id} />
                </DataTableSelect>
              </DataTableCell>
              <DataTableCell row={row} col={1} editable>
                {({ editing }) =>
                  editing ? (
                    <DataTableEditor aria-label="姓名" />
                  ) : (
                    <DataTableDisplay>{names[id]}</DataTableDisplay>
                  )
                }
              </DataTableCell>
              <DataTableCell row={row} col={2}>
                {joined(id)}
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
                  aria-label={`${names[id]} 的更多操作`}
                />
              </DataTableCell>
            </DataTableRow>
          ))}
        </tbody>
      </DataTable>
    </div>
  );
}
