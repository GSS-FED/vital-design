import { DataTableColumnHeader } from '@/blocks/data-table/components/data-table-column-header';
import { TablePagination } from '@/blocks/table-pagination/components/table-pagination';
import { Badge } from '@/components/badge/Badge';
import { Button } from '@/components/button/Button';
import { Card } from '@/components/card/Card';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/dialog/Dialog';
import {
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@/components/dropdown-menu/DropdownMenu';
import { Field, FieldLabel } from '@/components/field/Field';
import { SearchBar } from '@/components/search-bar/SearchBar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemCheck,
  SelectItemText,
  SelectTrigger,
} from '@/components/select/Select';
import { Tabs, TabsList, TabsTrigger } from '@/components/tabs/Tabs';
import { toastManager } from '@/components/toast/Toast';
import { useIsMobile } from '@/hooks/useIsMobile';
import { UserIcon } from '@/icons/UserIcon';
import type {
  ColumnDef,
  RowSelectionState,
} from '@tanstack/react-table';
import {
  type ReactNode,
  useCallback,
  useMemo,
  useState,
} from 'react';
import { ConfirmAlert } from '../components/ConfirmAlert';
import { FilterSelect } from '../components/FilterSelect';
import { MoreMenu } from '../components/MoreMenu';
import { PageHeader } from '../components/PageHeader';
import { StatusTag } from '../components/StatusTag';
import { BulkSelectionBar } from '../components/data-grid/BulkSelectionBar';
import { ListDataTable } from '../components/data-grid/ListDataTable';
import { AppShell } from '../components/layout/AppShell';
import {
  CATEGORIES,
  PEOPLE,
  type Repair,
  STATUSES,
  findStatus,
} from '../data/repairs';
import { href, navigate } from '../lib/router';

const ME = '黃柏翰';
const PEOPLE_ITEMS = PEOPLE.map((p) => ({ value: p, label: p }));
const UNASSIGNED = '__none__';

type View = 'all' | 'unassigned' | 'mine';

function Empty({ children }: { children: string }) {
  return (
    <span className="text-grayscale-opacity-400">{children}</span>
  );
}

export function RepairListPage({
  repairs,
  onAssign,
  onDelete,
}: {
  repairs: Repair[];
  onAssign: (ids: string[], person: string) => void;
  onDelete: (ids: string[]) => void;
}) {
  const isMobile = useIsMobile();
  const [moreFilters, setMoreFilters] = useState(false);
  const [view, setView] = useState<View>('all');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  const [assignee, setAssignee] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [rowSelection, setRowSelection] = useState<RowSelectionState>(
    {},
  );
  const [assignIds, setAssignIds] = useState<string[] | null>(null);
  const [assignTo, setAssignTo] = useState<string | null>(null);
  const [deleteIds, setDeleteIds] = useState<string[] | null>(null);

  const unassignedCount = repairs.filter(
    (r) => r.assignee === null,
  ).length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return repairs.filter((r) => {
      if (view === 'unassigned' && r.assignee !== null) return false;
      if (view === 'mine' && r.applicant !== ME) return false;
      if (q && !`${r.no} ${r.equipment}`.toLowerCase().includes(q))
        return false;
      if (status && r.statusId !== status) return false;
      if (category && r.category !== category) return false;
      if (assignee === UNASSIGNED && r.assignee !== null)
        return false;
      if (
        assignee &&
        assignee !== UNASSIGNED &&
        r.assignee !== assignee
      )
        return false;
      return true;
    });
  }, [repairs, view, query, status, category, assignee]);

  const pageCount = Math.max(
    1,
    Math.ceil(filtered.length / pageSize),
  );
  const hasFilter = Boolean(query || status || category || assignee);
  const visibleIds = new Set(filtered.map((r) => r.id));
  const selectedIds = Object.keys(rowSelection).filter(
    (id) => rowSelection[id] && visibleIds.has(id),
  );

  function resetFilters() {
    setQuery('');
    setStatus(null);
    setCategory(null);
    setAssignee(null);
    setPage(1);
  }

  function changeFilter<T>(setter: (v: T) => void) {
    return (v: T) => {
      setter(v);
      setPage(1);
    };
  }

  const rowActions = useCallback(
    (row: Repair) => (
      <MoreMenu label={`${row.no} 更多操作`}>
        <DropdownMenuGroup>
          <DropdownMenuItem
            onClick={() => navigate(`/repairs/${row.id}`)}
          >
            檢視
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => {
              setAssignTo(row.assignee);
              setAssignIds([row.id]);
            }}
          >
            指派
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onClick={() => setDeleteIds([row.id])}
        >
          刪除
        </DropdownMenuItem>
      </MoreMenu>
    ),
    [],
  );

  const columns = useMemo<ColumnDef<Repair>[]>(
    () => [
      {
        id: 'no',
        accessorKey: 'no',
        size: 160,
        enableHiding: false,
        meta: { label: '單號' },
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="單號" />
        ),
        cell: ({ row }) => (
          <a
            href={href(`/repairs/${row.original.id}`)}
            className="rounded-sm text-primary-500 hover:underline focus-visible:shadow-focus-ring-primary focus-visible:outline-none"
          >
            {row.original.no}
          </a>
        ),
      },
      {
        id: 'equipment',
        accessorKey: 'equipment',
        size: 240,
        enableHiding: false,
        meta: { label: '設備名稱' },
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="設備名稱" />
        ),
        cell: ({ row }) => (
          <span
            className="block truncate"
            title={row.original.equipment}
          >
            {row.original.equipment}
          </span>
        ),
      },
      {
        id: 'category',
        accessorKey: 'category',
        size: 120,
        meta: { label: '類別' },
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="類別" />
        ),
      },
      {
        id: 'status',
        accessorFn: (r) => findStatus(r.statusId).label,
        size: 120,
        meta: { label: '狀態' },
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="狀態" />
        ),
        cell: ({ row }) => {
          const s = findStatus(row.original.statusId);
          return (
            <StatusTag color={s.color} variant={s.variant}>
              {s.label}
            </StatusTag>
          );
        },
      },
      {
        id: 'assignee',
        accessorFn: (r) => r.assignee ?? '',
        size: 120,
        meta: { label: '負責人' },
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="負責人" />
        ),
        cell: ({ row }) =>
          row.original.assignee ?? <Empty>未指派</Empty>,
      },
      {
        id: 'appliedAt',
        accessorKey: 'appliedAt',
        size: 130,
        meta: { label: '申請日期' },
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="申請日期" />
        ),
      },
    ],
    [],
  );

  return (
    <AppShell
      header={
        <PageHeader
          title="報修單"
          tabs={
            <Tabs
              value={view}
              onValueChange={(v) => {
                setView(v as View);
                setPage(1);
                setRowSelection({});
              }}
            >
              <TabsList>
                <TabsTrigger value="all">全部</TabsTrigger>
                <TabsTrigger value="unassigned">
                  待指派
                  <Badge size="md">{unassignedCount}</Badge>
                </TabsTrigger>
                <TabsTrigger value="mine">我的申請</TabsTrigger>
              </TabsList>
            </Tabs>
          }
          primaryAction={{
            label: '新增報修',
            onClick: () => navigate('/repairs/new'),
          }}
        />
      }
    >
      {/* 手機篩選（responsive.md）：搜尋＋「更多篩選」；條件在下方面板一欄一個，選了就套用 */}
      {isMobile ? (
        <>
          <Card className="shrink-0">
            <div className="flex h-12 items-center gap-2 px-3">
              <SearchBar
                aria-label="搜尋報修單"
                placeholder="單號、設備名稱"
                width="100%"
                value={query}
                onChange={changeFilter(setQuery)}
                className="h-8 min-w-0 flex-1 rounded-full border-none focus-within:shadow-focus-ring-primary"
              />
              <Button
                variant="text"
                theme="default"
                data-more-filters=""
                aria-expanded={moreFilters}
                onClick={() => setMoreFilters((v) => !v)}
              >
                更多篩選
                {[status, category, assignee].filter(Boolean)
                  .length ? (
                  <Badge size="md">
                    {
                      [status, category, assignee].filter(Boolean)
                        .length
                    }
                  </Badge>
                ) : null}
              </Button>
            </div>
          </Card>
          {moreFilters ? (
            <Card className="shrink-0 shadow-emphasis">
              <div className="flex flex-col items-start gap-3 p-4">
                <FilterSelect
                  label="狀態"
                  items={STATUSES.map((s) => ({
                    value: s.id,
                    label: s.label,
                  }))}
                  value={status}
                  onChange={changeFilter(setStatus)}
                />
                <FilterSelect
                  label="類別"
                  items={CATEGORIES.map((c) => ({
                    value: c,
                    label: c,
                  }))}
                  value={category}
                  onChange={changeFilter(setCategory)}
                />
                <FilterSelect
                  label="負責人"
                  items={[
                    ...PEOPLE_ITEMS,
                    { value: UNASSIGNED, label: '未指派' },
                  ]}
                  value={assignee}
                  onChange={changeFilter(setAssignee)}
                />
              </div>
              <div className="flex items-center justify-between border-t border-grayscale-opacity-200 px-4 py-3">
                <Button
                  variant="text"
                  theme="default"
                  disabled={!hasFilter}
                  onClick={resetFilters}
                >
                  重設條件
                </Button>
                <Button
                  theme="primary"
                  onClick={() => setMoreFilters(false)}
                >
                  完成
                </Button>
              </div>
            </Card>
          ) : null}
        </>
      ) : (
        // 桌機篩選列：獨立白卡、單列；搜尋最左，搜尋與篩選、篩選與重設條件間距 24，篩選之間 8（list-page.md filterBar.spacing）
        <Card className="shrink-0">
          <div className="flex h-12.5 items-center gap-6 px-3">
            <SearchBar
              aria-label="搜尋報修單"
              placeholder="請輸入單號、設備名稱"
              width="280px"
              value={query}
              onChange={changeFilter(setQuery)}
              className="h-8 shrink-0 rounded-full border-none focus-within:shadow-focus-ring-primary"
            />
            <div className="flex items-center gap-2">
              <FilterSelect
                label="狀態"
                items={STATUSES.map((s) => ({
                  value: s.id,
                  label: s.label,
                }))}
                value={status}
                onChange={changeFilter(setStatus)}
              />
              <FilterSelect
                label="類別"
                items={CATEGORIES.map((c) => ({
                  value: c,
                  label: c,
                }))}
                value={category}
                onChange={changeFilter(setCategory)}
              />
              <FilterSelect
                label="負責人"
                items={[
                  ...PEOPLE_ITEMS,
                  { value: UNASSIGNED, label: '未指派' },
                ]}
                value={assignee}
                onChange={changeFilter(setAssignee)}
              />
            </div>
            <Button
              variant="text"
              theme="default"
              disabled={!hasFilter}
              onClick={resetFilters}
            >
              重設條件
            </Button>
          </div>
        </Card>
      )}

      <div className="flex shrink-0 items-baseline gap-2">
        <h2 className="text-h3 font-medium text-grayscale-opacity-900">
          報修列表
        </h2>
        <span className="text-caption-1 text-grayscale-opacity-600">
          共 {filtered.length} 筆 / {pageCount} 頁
        </span>
      </div>

      {isMobile ? (
        <MobileRepairList
          rows={filtered.slice(
            (Math.min(page, pageCount) - 1) * pageSize,
            Math.min(page, pageCount) * pageSize,
          )}
          rowActions={rowActions}
          page={Math.min(page, pageCount)}
          pageCount={pageCount}
          onPageChange={setPage}
        />
      ) : (
        <Card className="relative shrink-0">
          <ListDataTable
            data={filtered}
            columns={columns}
            rowLabel={(r) => `${r.no} ${r.equipment}`}
            rowActions={rowActions}
            rowSelection={rowSelection}
            onRowSelectionChange={setRowSelection}
            page={Math.min(page, pageCount)}
            pageSize={pageSize}
            empty={
              // 查無資料：只放說明；清除條件用篩選列上的「重設條件」（list-page.md states.noResult）
              <div className="flex flex-col items-center justify-center py-16">
                <p className="text-body text-grayscale-opacity-600">
                  找不到符合條件的資料
                </p>
              </div>
            }
            footer={
              <TablePagination
                page={Math.min(page, pageCount)}
                pageSize={pageSize}
                total={filtered.length}
                onPageChange={setPage}
                onPageSizeChange={(size) => {
                  setPageSize(size);
                  setPage(1);
                }}
              />
            }
          />
          <BulkSelectionBar
            selectedCount={selectedIds.length}
            totalCount={filtered.length}
            onSelectAll={() =>
              setRowSelection(
                Object.fromEntries(filtered.map((r) => [r.id, true])),
              )
            }
            onClear={() => setRowSelection({})}
            actions={[
              {
                id: 'assign',
                label: '指派',
                icon: <UserIcon className="size-4" />,
                onClick: () => {
                  setAssignTo(null);
                  setAssignIds(selectedIds);
                },
              },
              {
                id: 'delete',
                label: '刪除',
                destructive: true,
                onClick: () => setDeleteIds(selectedIds),
              },
            ]}
          />
        </Card>
      )}

      {/* 指派：Dialog 600，必填未選時 Primary disabled */}
      <Dialog
        open={assignIds !== null}
        onOpenChange={(open) => !open && setAssignIds(null)}
      >
        <DialogContent closeLabel="關閉">
          <DialogHeader>
            <DialogTitle>
              {assignIds && assignIds.length > 1
                ? `指派 ${assignIds.length} 筆報修單`
                : '指派報修單'}
            </DialogTitle>
          </DialogHeader>
          <DialogBody>
            <Field>
              <FieldLabel htmlFor="assign-to" required>
                負責人
              </FieldLabel>
              <Select
                items={PEOPLE_ITEMS}
                value={assignTo}
                onValueChange={setAssignTo}
              >
                <SelectTrigger
                  id="assign-to"
                  placeholder="請選擇負責人"
                />
                <SelectContent>
                  {PEOPLE_ITEMS.map((p) => (
                    <SelectItem key={p.value} value={p.value}>
                      <SelectItemText>{p.label}</SelectItemText>
                      <SelectItemCheck />
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </DialogBody>
          <DialogFooter>
            <DialogClose
              render={
                <Button variant="default" theme="default">
                  取消
                </Button>
              }
            />
            <Button
              theme="primary"
              disabled={!assignTo}
              onClick={() => {
                if (!assignIds || !assignTo) return;
                onAssign(assignIds, assignTo);
                toastManager.add({
                  type: 'success',
                  title: `已指派 ${assignIds.length} 筆給 ${assignTo}`,
                });
                setAssignIds(null);
                setRowSelection({});
              }}
            >
              指派
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 刪除：Alert 二次確認（ConfirmAlert＝VD AlertDialog）；［取消］［刪除（紅字）］ */}
      <ConfirmAlert
        open={deleteIds !== null}
        onOpenChange={(open) => !open && setDeleteIds(null)}
        title={`確定要刪除 ${deleteIds?.length ?? 0} 筆報修單？`}
        description="刪除後無法復原，報修單的處理紀錄也會一併刪除。"
        confirmLabel="刪除"
        danger
        onConfirm={() => {
          if (!deleteIds) return;
          onDelete(deleteIds);
          toastManager.add({
            type: 'success',
            title: `${deleteIds.length} 筆刪除成功`,
          });
          setDeleteIds(null);
          setRowSelection({});
        }}
      />
    </AppShell>
  );
}

/**
 * 手機列表（responsive.md 列表頁）：表格改卡片列，整列可點、⋯ 一直顯示；高約 68。
 * ⚠️ 手機的批次操作（勾選後的狀態）待設計決定（Notion J4），這裡先不提供勾選。
 */
function MobileRepairList({
  rows,
  rowActions,
  page,
  pageCount,
  onPageChange,
}: {
  rows: Repair[];
  rowActions: (row: Repair) => ReactNode;
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
}) {
  return (
    <Card className="shrink-0">
      {rows.length === 0 ? (
        // 查無資料：清除條件在「更多篩選」面板的「重設條件」（list-page.md states.noResult）
        <div className="flex flex-col items-center justify-center py-16">
          <p className="text-body text-grayscale-opacity-600">
            找不到符合條件的資料
          </p>
        </div>
      ) : (
        <ul className="flex flex-col">
          {rows.map((r) => {
            const st = findStatus(r.statusId);
            return (
              <li
                key={r.id}
                className="flex items-center gap-2 border-b border-grayscale-opacity-200 pr-3 last:border-b-0"
              >
                <a
                  href={href(`/repairs/${r.id}`)}
                  className="flex min-h-17 min-w-0 flex-1 flex-col justify-center gap-1 py-3 pl-4 focus-visible:shadow-focus-ring-primary focus-visible:outline-none"
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-body font-medium text-grayscale-opacity-900">
                      {r.equipment}
                    </span>
                    <span className="shrink-0 text-caption-1 text-grayscale-opacity-600">
                      {r.appliedAt}
                    </span>
                  </span>
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-caption-1 text-grayscale-opacity-600">
                      {r.no}・{r.category}・{r.assignee ?? '未指派'}
                    </span>
                    <StatusTag color={st.color} variant={st.variant}>
                      {st.label}
                    </StatusTag>
                  </span>
                </a>
                {rowActions(r)}
              </li>
            );
          })}
        </ul>
      )}
      {pageCount > 1 ? (
        <div className="flex items-center justify-between border-t border-grayscale-opacity-200 px-3 py-2">
          <Button
            variant="text"
            theme="default"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
          >
            上一頁
          </Button>
          <span className="text-caption-1 text-grayscale-opacity-600">
            第 {page} / {pageCount} 頁
          </span>
          <Button
            variant="text"
            theme="default"
            disabled={page >= pageCount}
            onClick={() => onPageChange(page + 1)}
          >
            下一頁
          </Button>
        </div>
      ) : null}
    </Card>
  );
}
