<!-- The Svelte twin of MembersGrid.tsx, bound with the Svelte binding of the
     data-table primitive, for test/data-table.test.tsx. -->
<script lang="ts">
  import type { DataTableSort } from '@fed/vital-ui/primitives';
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
  } from '../bindings/data-table-svelte';

  const ids = ['lin', 'wang', 'chen'];
  const joined = ['2024/03/18', '2025/01/06', '2025/06/23'];

  let names = $state(['林佳穎', '王大明', '陳怡君']);
  let sort = $state<DataTableSort>(null);
</script>

<div data-slot="table-container">
  <DataTable
    rowIds={ids}
    cols={4}
    selectable
    {sort}
    onSortChange={(next: DataTableSort) => (sort = next)}
    cellValue={(row: number) => names[row]}
    onCellCommit={(row: number, _col: number, text: string) => {
      if (!text.trim()) return false;
      names = names.map((name, i) => (i === row ? text : name));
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
          <DataTableColumnHeader value="name">姓名</DataTableColumnHeader>
          <DataTableResizeHandle value="name" aria-label="調整姓名欄寬" />
        </DataTableHead>
        <DataTableHead value="joined">
          <DataTableColumnHeader value="joined">加入日期</DataTableColumnHeader>
        </DataTableHead>
        <DataTableHead value="actions" data-pinned="right" aria-label="操作" />
      </tr>
    </thead>
    <tbody data-slot="table-body">
      {#each ids as id, row (id)}
        <DataTableRow value={id}>
          <DataTableCell {row} col={0} control data-pinned="left">
            <DataTableSelect value={id} {row} col={0} aria-label={`選取 ${names[row]}`}>
              <DataTableSelectIndicator value={id} />
            </DataTableSelect>
          </DataTableCell>
          <DataTableCell {row} col={1} editable>
            {#snippet children({ editing }: { editing: boolean })}
              {#if editing}
                <DataTableEditor aria-label="姓名" />
              {:else}
                <DataTableDisplay>{names[row]}</DataTableDisplay>
              {/if}
            {/snippet}
          </DataTableCell>
          <DataTableCell {row} col={2}>{joined[row]}</DataTableCell>
          <DataTableCell {row} col={3} control data-pinned="right">
            <DataTableControl
              {row}
              col={3}
              type="button"
              data-slot="button"
              data-variant="text"
              data-size="icon-lg"
              aria-label={`${names[row]} 的更多操作`}
            />
          </DataTableCell>
        </DataTableRow>
      {/each}
    </tbody>
  </DataTable>
</div>
