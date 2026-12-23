# Data Table

> Generic data table with grouping, add rows per group, search, sorting, column resizing and reordering, row selection, and inline and popover cell editing.

## Preview

```tsx
import { ReviewTaskTable } from '@/blocks/data-table/review-task-table';

export function DataTableExample() {
  return <ReviewTaskTable />;
}
```

In the review task example, click a cell to edit it. Task (任務) and Notes (備註) are editable inline. Status (狀態), Collaborators (協作者), Due date (期限), and Tags (標籤) open a popover.

Click a column header to sort or drag its edge to resize. Select rows to show the selection toolbar. Use **Group by (分群)** to group rows and **Show columns (顯示欄位)** to hide or reorder columns.

### One level of grouping

Every group gets its own header and an **Add task (新增任務)** row, which starts the new row with that group's values.

```tsx
import { ReviewTaskTable } from '@/blocks/data-table/review-task-table';

export function DataTableOneLevelExample() {
  return <ReviewTaskTable grouping={['project']} />;
}
```

### Two levels of grouping

The outer group can select every row inside it. A project with no tasks still shows, through `groupingConfig.empty`.

```tsx
import { ReviewTaskTable } from '@/blocks/data-table/review-task-table';

export function DataTableTwoLevelsExample() {
  return <ReviewTaskTable grouping={['project', 'status']} />;
}
```

## Use your own rows

The block is meant to be copied and changed. `data-table.tsx` is generic; the review-task example lives in `columns.tsx`, `data.ts`, and `review-task-table.tsx`. Replace those three with your own.

1. Define your row type. It needs a string `id`.

   ```ts
   export type Member = { id: string; name: string; team: string };
   ```

2. Write the data columns. The table adds the checkbox and actions columns itself. It reads three `meta` fields:

   | Field        | Effect                                                         |
   | ------------ | -------------------------------------------------------------- |
   | `label`      | Label for Show columns and screen readers. Defaults to the id. |
   | `editable`   | Cells get the editable hover.                                  |
   | `searchable` | The search box matches this column's value.                    |

   `enableHiding: false` prevents users from hiding a column in Show columns. Cells save edits with `table.options.meta.updateRow(row.id, patch)`.

   ```tsx
   export const memberColumns: ColumnDef<Member>[] = [
     {
       id: 'name',
       accessorFn: (row) => row.name,
       header: ({ column }) => (
         <DataTableColumnHeader column={column} title="姓名" />
       ),
       meta: { label: '姓名', searchable: true },
       enableHiding: false,
       cell: ({ row }) => row.original.name,
     },
   ];
   ```

3. Render the table. Keys in `groupingConfig` are the fields the Group by menu offers. Leave out `createRow` to hide the controls for adding rows.

   ```tsx
   <DataTable
     data={members}
     columns={memberColumns}
     groupingConfig={{ team: { label: '團隊' } }}
     itemName="成員"
     rowLabel={(member) => member.name}
     createRow={(values) => ({
       name: '',
       team: '',
       ...values,
       id: crypto.randomUUID(),
     })}
   />
   ```

## Composition

This block is built on the following Vittal Design primitives:

- `Avatar`, `Button`, `Calendar`, `Card`, `Checkbox`, `DropdownMenu`, `Editable`, `Popover`, `SearchBar`, `Select`, `Switch`, `Table`, `Tag`, `Toolbar`
- `CaretDownSolidIcon`, `CaretUpSolidIcon`, `CheckSolidIcon`, `AngleDownIcon`, `XmarkIcon`, `EllipsisIcon`, `PlusIcon`
- [`@tanstack/react-table`](https://tanstack.com/table/v8) for table state

## Props

Each row in `DataTable` needs a unique string `id`. The required props are `data`, `columns`, and `rowLabel`.

| Prop             | Type                                | Default | Description                                                       |
| ---------------- | ----------------------------------- | ------- | ----------------------------------------------------------------- |
| `data`           | `readonly TData[]`                  | —       | Initial rows, copied once when the table mounts.                  |
| `columns`        | `ColumnDef<TData>[]`                | —       | Data columns. The table adds selection and actions automatically. |
| `rowLabel`       | `(row: TData) => string`            | —       | Provides an accessible name for each row's checkbox.              |
| `groupingConfig` | `GroupingConfig`                    | `{}`    | Fields, labels, and order in the grouping menu.                   |
| `grouping`       | `readonly string[]`                 | `[]`    | Initial grouping keys, outermost first.                           |
| `itemName`       | `string`                            | `'項目'`  | Name of a row in action labels, such as “task”.                   |
| `createRow`      | `(values: Partial<TData>) => TData` | —       | Builds a row from group values. Omit to hide the add action.      |
| `className`      | `string`                            | —       | CSS class for the outer card.                                     |

## Files

| File                           | Description                                                     |
| ------------------------------ | --------------------------------------------------------------- |
| `data-table.tsx`               | Generic table: state, grouping layout, pinning, selection       |
| `review-task-table.tsx`        | Example entry — wires the table to the review-task columns      |
| `columns.tsx`                  | Example columns, with text, status, people, date, and tag cells |
| `data.ts`                      | Example rows, people, tags, and grouping config                 |
| `group-tree.ts`                | Builds the group tree from rows and grouping keys               |
| `action-bar.tsx`               | Search, Group by menu, Show columns panel, and row menu         |
| `add-row.tsx`                  | Control for adding a row at the end of the table or a group     |
| `data-table-column-header.tsx` | Sortable header with hover arrows                               |
| `group-row.tsx`                | Group header row and nesting rails                              |
| `pinning.ts`                   | Pinned column offsets and display order                         |
| `popover-edit.tsx`             | Popover cell plus people, tags, and date editors                |
| `resize-handle.tsx`            | Column resize handle with a full-height guide                   |
| `select-column.tsx`            | Checkbox and actions columns, and group selection               |
| `selection-bar.tsx`            | Floating bar for the checked rows                               |

## Installation

```bash
npx shadcn@latest add @vital-design/data-table
```

This installs the block under `src/blocks/data-table/` and pulls every required primitive automatically.
