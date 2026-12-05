import { ActionBar } from '@/blocks/data-table/components/action-bar';
import {
  getLeafColumnsInDisplayOrder,
  getPinningStyles,
} from '@/blocks/data-table/components/pinning';
import { ResizeHandle } from '@/blocks/data-table/components/resize-handle';
import { selectColumn } from '@/blocks/data-table/components/select-column';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/table/Table';
import { cn } from '@/lib/utils';
import {
  type ColumnDef,
  type ColumnOrderState,
  type RowSelectionState,
  type SortingState,
  type VisibilityState,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { type ReactNode, useMemo, useState } from 'react';

/**
 * 列表頁 Grid（vd-rules/patterns/list-page.md content.gridUX）。
 *
 * VD 的 data-table block 無法：吃外部篩選後的資料（只在初始化複製一次）、
 * 換列尾動作、在選取列放「指派」、刪除前確認，也不含 Table Pagination。
 * 規則不允許改 src/blocks/，所以這裡用 tanstack v8 ＋ VD Table 組平面表格，
 * 重用 block 匯出的 selectColumn、ResizeHandle、ActionBar（顯示欄位）、pinning。
 * VD 沒有，待補：block 開放 rowActions／selectionActions／controlled data。
 * selectable=false 時不顯示勾選欄（只瀏覽、不做批次的列表）；不傳 rowActions 時不顯示列尾 ⋯。
 */
const EMPTY_SELECTION: RowSelectionState = {};

/**
 * 首尾欄內距（components/table-grid.md cells.edge，2026-11-26 設計決議）：
 * 勾選欄 左 16／右 8；緊鄰勾選欄的欄 左 8／右 12；沒有勾選欄時第一欄 左 24／右 12；最後一欄 左 12／右 24；
 * 最後一欄是 ⋯ 時左右 12；其他欄左右 12（VD 預設 px-3）。
 */
function edgePadding(id: string, ids: readonly string[]) {
  const index = ids.indexOf(id);
  // VD Table 對勾選欄寫了 [&:has([role=checkbox])]:px-3，要用同一個 variant 才蓋得過
  if (id === 'select')
    return '[&:has([role=checkbox])]:pl-4 [&:has([role=checkbox])]:pr-2';
  if (index > 0 && ids[index - 1] === 'select') return 'pl-2 pr-3';
  if (index === 0) return 'pl-6 pr-3';
  if (id === 'actions') return 'px-3';
  if (index === ids.length - 1) return 'pl-3 pr-6';
  return undefined;
}

export function ListDataTable<TData extends { id: string }>({
  data,
  columns: dataColumns,
  rowLabel,
  rowActions,
  selectable = true,
  rowSelection = EMPTY_SELECTION,
  onRowSelectionChange,
  page,
  pageSize,
  footer,
  empty,
}: {
  data: readonly TData[];
  columns: ColumnDef<TData>[];
  rowLabel: (row: TData) => string;
  rowActions?: (row: TData) => ReactNode;
  /** 需要批次操作才開（預設 true）；false 時不顯示勾選欄 */
  selectable?: boolean;
  rowSelection?: RowSelectionState;
  onRowSelectionChange?: (next: RowSelectionState) => void;
  /** 從 1 開始 */
  page: number;
  pageSize: number;
  /** Table Pagination */
  footer: ReactNode;
  /** 沒有資料時，表頭與分頁之間顯示的內容 */
  empty: ReactNode;
}) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnVisibility, setColumnVisibility] =
    useState<VisibilityState>({});
  const [columnOrder, setColumnOrder] = useState<ColumnOrderState>(
    [],
  );

  const columns = useMemo<ColumnDef<TData>[]>(
    () => [
      ...(selectable ? [selectColumn<TData>(rowLabel)] : []),
      ...dataColumns,
      ...(rowActions
        ? [
            {
              id: 'actions',
              header: () => <span className="sr-only">操作</span>,
              size: 44,
              minSize: 44,
              maxSize: 44,
              enableSorting: false,
              enableHiding: false,
              enableResizing: false,
              cell: ({ row }: { row: { original: TData } }) =>
                rowActions(row.original),
            } as ColumnDef<TData>,
          ]
        : []),
    ],
    [dataColumns, rowLabel, rowActions, selectable],
  );

  const table = useReactTable({
    data: data as TData[],
    columns,
    state: {
      sorting,
      rowSelection,
      columnVisibility,
      columnOrder,
      pagination: { pageIndex: page - 1, pageSize },
    },
    initialState: {
      columnPinning: {
        left: selectable ? ['select'] : [],
        right: rowActions ? ['actions'] : [],
      },
    },
    defaultColumn: { minSize: 48, maxSize: 480 },
    columnResizeMode: 'onChange',
    sortDescFirst: false,
    enableRowSelection: selectable,
    manualPagination: false,
    autoResetPageIndex: false,
    getRowId: (row) => row.id,
    onSortingChange: setSorting,
    onRowSelectionChange: (updater) =>
      onRowSelectionChange?.(
        typeof updater === 'function'
          ? updater(rowSelection)
          : updater,
      ),
    onColumnVisibilityChange: setColumnVisibility,
    onColumnOrderChange: setColumnOrder,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const leafColumns = getLeafColumnsInDisplayOrder(table);
  const rows = table.getRowModel().rows;
  const leafIds = table
    .getVisibleLeafColumns()
    .map((column) => column.id);
  const fields = table
    .getAllLeafColumns()
    .filter(
      (column) => column.id !== 'select' && column.id !== 'actions',
    )
    .map((column) => ({
      id: column.id,
      label: column.columnDef.meta?.label ?? column.id,
      locked: !column.getCanHide(),
    }));

  return (
    <>
      {/* 搜尋在上方篩選列；Grid 工具列內建搜尋用 data-slot 隱藏（list-page.md content.search） */}
      <div className="[&_[data-slot=search-bar]]:hidden">
        <ActionBar
          query=""
          searchPlaceholder=""
          groupingKeys={[]}
          groupingFields={[]}
          fields={fields}
          visibility={columnVisibility}
          columnOrder={columnOrder}
          onQueryChange={() => {}}
          onGroupingChange={() => {}}
          onColumnsChange={(visibility, order) => {
            setColumnVisibility(visibility);
            setColumnOrder(order);
          }}
        />
      </div>
      <Table
        className="table-fixed border-separate border-spacing-0"
        containerClassName={cn(
          'overflow-auto',
          rows.length === 0 && 'flex-none',
        )}
        style={{ width: table.getTotalSize(), minWidth: '100%' }}
      >
        <colgroup>
          {leafColumns.map((column) => (
            <col
              key={column.id}
              style={{ width: column.getSize() }}
            />
          ))}
        </colgroup>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow
              key={headerGroup.id}
              className="border-b-0 hover:bg-transparent"
            >
              {headerGroup.headers.map((header) => {
                const pinned = header.column.getIsPinned();
                const sort = header.column.getIsSorted();
                return (
                  <TableHead
                    key={header.id}
                    aria-sort={
                      header.column.getCanSort()
                        ? sort === 'asc'
                          ? 'ascending'
                          : sort === 'desc'
                            ? 'descending'
                            : 'none'
                        : undefined
                    }
                    style={getPinningStyles(header.column, 16)}
                    className={cn(
                      'group/th sticky top-0 z-10 border-t border-b border-grayscale-opacity-300 bg-background',
                      edgePadding(header.column.id, leafIds),
                      pinned === 'left' && 'text-center',
                      header.column.getIsLastColumn('center') &&
                        'border-r-0',
                    )}
                  >
                    {header.isPlaceholder ? null : (
                      <>
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                        <ResizeHandle
                          header={header}
                          label={`調整${header.column.columnDef.meta?.label ?? header.column.id}欄寬`}
                        />
                      </>
                    )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.id}
              data-state={
                row.getIsSelected() ? 'selected' : undefined
              }
              className="group transition-colors even:not-data-[state=selected]:bg-grayscale-100 hover:not-data-[state=selected]:bg-grayscale-200 data-[state=selected]:bg-primary-50"
            >
              {row.getVisibleCells().map((cell) => {
                const pinned = cell.column.getIsPinned();
                return (
                  <TableCell
                    key={cell.id}
                    style={getPinningStyles(cell.column)}
                    className={cn(
                      'border-b border-grayscale-opacity-300 text-body',
                      pinned &&
                        'bg-background group-even:bg-grayscale-100 group-hover:bg-grayscale-200 group-data-[state=selected]:bg-primary-50',
                      edgePadding(cell.column.id, leafIds),
                      pinned === 'left' && 'text-center',
                      cell.column.getIsLastColumn('center') &&
                        'border-r-0',
                    )}
                  >
                    {flexRender(
                      cell.column.columnDef.cell,
                      cell.getContext(),
                    )}
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {rows.length === 0 ? (
        <div className="flex flex-1 flex-col">{empty}</div>
      ) : null}
      {
        data.length > 0
          ? footer
          : null /* 沒有資料不顯示分頁列（empty-state.md） */
      }
    </>
  );
}
