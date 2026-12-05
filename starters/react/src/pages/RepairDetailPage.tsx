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
import { DropdownMenuItem } from '@/components/dropdown-menu/DropdownMenu';
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/field/Field';
import { SearchBar } from '@/components/search-bar/SearchBar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemCheck,
  SelectItemText,
  SelectTrigger,
} from '@/components/select/Select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/table/Table';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/tabs/Tabs';
import { Textarea } from '@/components/textarea/Textarea';
import { toastManager } from '@/components/toast/Toast';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/tooltip/Tooltip';
import { FileLinesIcon } from '@/icons/FileLinesIcon';
import { PlusIcon } from '@/icons/PlusIcon';
import { type ReactNode, useState } from 'react';
import { EmptyState } from '../components/EmptyState';
import { MoreMenu } from '../components/MoreMenu';
import { PageHeader } from '../components/PageHeader';
import { StatusTag } from '../components/StatusTag';
import { AppShell } from '../components/layout/AppShell';
import {
  type Repair,
  type RepairRecord,
  URGENCY,
  findStatus,
} from '../data/repairs';
import { navigate } from '../lib/router';

const RECORD_ACTIONS = [
  '到場檢查',
  '更換零件',
  '送修',
  '測試完成',
  '其他',
].map((v) => ({ value: v, label: v }));

function HeaderField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1 md:border-l md:border-border md:px-4 md:first:border-l-0">
      <span className="text-caption-2 text-grayscale-opacity-600">
        {label}
      </span>
      <span className="text-body text-grayscale-opacity-900">
        {children}
      </span>
    </div>
  );
}

function ReadonlyField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-2">
      <dt className="w-[100px] shrink-0 py-1.5 text-body text-grayscale-opacity-600">
        {label}
      </dt>
      <dd className="min-w-0 flex-1 py-1.5 text-body whitespace-pre-wrap text-grayscale-opacity-900">
        {children}
      </dd>
    </div>
  );
}

function Dash() {
  return <span className="text-grayscale-opacity-400">-</span>;
}

export function RepairDetailPage({
  repair,
  onAddRecord,
  onClose,
}: {
  repair: Repair | undefined;
  onAddRecord: (id: string, record: RepairRecord) => void;
  onClose: (id: string) => void;
}) {
  const [tab, setTab] = useState('records');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [adding, setAdding] = useState(false);
  const [action, setAction] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [noteTouched, setNoteTouched] = useState(false);

  const back = {
    label: '報修單',
    onBack: () => navigate('/repairs'),
  };

  if (!repair) {
    return (
      <AppShell
        topBar="none"
        header={<PageHeader title="報修單" back={back} />}
      >
        <Card className="flex-1">
          <EmptyState
            message="找不到這張報修單，可能已被刪除。"
            action={
              <Button
                theme="primary"
                onClick={() => navigate('/repairs')}
              >
                返回報修單
              </Button>
            }
          />
        </Card>
      </AppShell>
    );
  }

  const status = findStatus(repair.statusId);
  const closed =
    repair.statusId === 'closed' || repair.statusId === 'done';
  const q = query.trim();
  const records = [...repair.records]
    .reverse()
    .filter(
      (r) => !q || `${r.handler} ${r.action} ${r.note}`.includes(q),
    );
  const pageCount = Math.max(1, Math.ceil(records.length / pageSize));
  const current = Math.min(page, pageCount);
  const pageRows = records.slice(
    (current - 1) * pageSize,
    current * pageSize,
  );
  const noteInvalid = noteTouched && note.trim() === '';

  function openAdd() {
    setAction(null);
    setNote('');
    setNoteTouched(false);
    setAdding(true);
  }

  return (
    <AppShell
      topBar="none"
      header={
        <PageHeader
          title="報修單"
          back={back}
          mobileActions={
            <>
              <MoreMenu label="更多操作" variant="default">
                <DropdownMenuItem onClick={() => window.print()}>
                  列印報修單
                </DropdownMenuItem>
              </MoreMenu>
              <Button
                theme="primary"
                disabled={closed}
                onClick={() => {
                  onClose(repair.id);
                  toastManager.add({
                    type: 'success',
                    title: '已結案',
                  });
                }}
              >
                {closed ? '已結案' : '結案'}
              </Button>
            </>
          }
          actions={
            <>
              <MoreMenu label="更多操作" size="lg" variant="default">
                <DropdownMenuItem onClick={() => window.print()}>
                  列印報修單
                </DropdownMenuItem>
              </MoreMenu>
              {closed ? (
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <span tabIndex={0} className="rounded-full" />
                    }
                  >
                    <Button size="lg" theme="primary" disabled>
                      結案
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    此報修單已完成或已結案
                  </TooltipContent>
                </Tooltip>
              ) : (
                <Button
                  size="lg"
                  theme="primary"
                  onClick={() => {
                    onClose(repair.id);
                    toastManager.add({
                      type: 'success',
                      title: '已結案',
                    });
                  }}
                >
                  結案
                </Button>
              )}
            </>
          }
        />
      }
    >
      {/* DetailCard：資料標頭＋Tabs＋分頁內容包在同一張白卡；單一 section 撐滿 */}
      <Card className="min-h-0 flex-1">
        {/* 資料標頭：桌機一整列；手機上下堆疊、欄位群兩欄（responsive.md 詳細頁） */}
        <div className="flex flex-col gap-3 px-4 pt-4 pb-3 md:flex-row md:items-start md:justify-between md:gap-6">
          <div className="min-w-0">
            <h2 className="truncate text-h2 font-medium text-grayscale-opacity-900">
              {repair.equipment}
            </h2>
            <p className="text-body text-grayscale-opacity-600">
              單號 {repair.no}・{repair.location}
            </p>
          </div>
          <div className="grid shrink-0 grid-cols-2 gap-3 md:flex md:gap-0">
            <HeaderField label="類別">{repair.category}</HeaderField>
            <HeaderField label="負責人">
              {repair.assignee ?? (
                <span className="text-grayscale-opacity-400">
                  未指派
                </span>
              )}
            </HeaderField>
            <HeaderField label="申請日期">
              {repair.appliedAt}
            </HeaderField>
            <HeaderField label="狀態">
              <StatusTag
                color={status.color}
                variant={status.variant}
              >
                {status.label}
              </StatusTag>
            </HeaderField>
          </div>
        </div>

        <Tabs
          value={tab}
          onValueChange={setTab}
          className="flex min-h-0 flex-1 flex-col"
        >
          <TabsList bordered className="px-4">
            <TabsTrigger value="records">
              處理紀錄
              <Badge size="md">{repair.records.length}</Badge>
            </TabsTrigger>
            <TabsTrigger value="content">報修內容</TabsTrigger>
          </TabsList>

          {/* 清單類分頁：白底、padding 16；標題「共 N 筆 / N 頁」＋右側唯一 Primary；不放重新整理 */}
          <TabsContent
            value="records"
            className="flex min-h-0 flex-1 flex-col gap-4 p-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-baseline gap-2">
                <h3 className="text-h3 font-medium text-grayscale-opacity-900">
                  處理紀錄
                </h3>
                <span className="text-caption-1 text-grayscale-opacity-600">
                  共 {records.length} 筆 / {pageCount} 頁
                </span>
              </div>
              <Button theme="primary" onClick={openAdd}>
                <PlusIcon data-icon="inline-start" />
                新增處理紀錄
              </Button>
            </div>
            <Card className="flex min-h-0 flex-1 flex-col">
              <div className="flex h-12 items-center px-3">
                <SearchBar
                  aria-label="搜尋處理紀錄"
                  placeholder="請輸入處理人、動作或說明"
                  width="100%"
                  value={query}
                  onChange={(v) => {
                    setQuery(v);
                    setPage(1);
                  }}
                  className="h-8 border-none md:max-w-[260px]"
                />
              </div>
              <Table
                containerClassName={
                  pageRows.length === 0
                    ? 'flex-none'
                    : 'min-h-0 flex-1 overflow-auto'
                }
              >
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-44 border-t border-grayscale-opacity-300">
                      處理時間
                    </TableHead>
                    <TableHead className="w-32 border-t border-grayscale-opacity-300">
                      處理人
                    </TableHead>
                    <TableHead className="w-32 border-t border-grayscale-opacity-300">
                      動作
                    </TableHead>
                    <TableHead className="border-t border-grayscale-opacity-300">
                      說明
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pageRows.map((r) => (
                    <TableRow
                      key={r.id}
                      className="text-body even:bg-grayscale-opacity-100"
                    >
                      <TableCell>{r.time}</TableCell>
                      <TableCell>{r.handler}</TableCell>
                      <TableCell>{r.action}</TableCell>
                      <TableCell>
                        <span className="line-clamp-2">{r.note}</span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {pageRows.length === 0 ? (
                q ? (
                  <div className="flex flex-1 flex-col items-center justify-center gap-3 py-12">
                    <p className="text-body text-grayscale-opacity-600">
                      找不到符合條件的資料
                    </p>
                    <Button
                      variant="default"
                      theme="default"
                      onClick={() => setQuery('')}
                    >
                      重設條件
                    </Button>
                  </div>
                ) : (
                  <EmptyState message="這張報修單還沒有處理紀錄，維修人員處理後會記錄在這裡。" />
                )
              ) : null}
              {/* 沒有資料時不顯示分頁列（patterns/empty-state.md） */}
              {records.length > 0 ? (
                <>
                  {/* 手機寬度放不下完整分頁列時在卡片內水平捲動（responsive.md：不讓整頁出現水平捲軸） */}
                  <div className="overflow-x-auto">
                    <TablePagination
                      page={current}
                      pageSize={pageSize}
                      total={records.length}
                      onPageChange={setPage}
                      onPageSizeChange={(s) => {
                        setPageSize(s);
                        setPage(1);
                      }}
                    />
                  </div>
                </>
              ) : null}
            </Card>
          </TabsContent>

          {/* 報修內容：本 POC 沒有 BizForm iframe，用唯讀欄位呈現（白底、padding 16） */}
          <TabsContent
            value="content"
            className="min-h-0 flex-1 overflow-auto p-4"
          >
            <div className="flex max-w-[800px] flex-col gap-6">
              <section className="flex flex-col gap-2">
                <h3 className="text-h3 font-medium text-grayscale-opacity-900">
                  基本資料
                </h3>
                <dl className="flex flex-col">
                  <ReadonlyField label="設備名稱">
                    {repair.equipment}
                  </ReadonlyField>
                  <ReadonlyField label="類別">
                    {repair.category}
                  </ReadonlyField>
                  <ReadonlyField label="地點">
                    {repair.location}
                  </ReadonlyField>
                  <ReadonlyField label="緊急程度">
                    {
                      URGENCY.find((u) => u.value === repair.urgency)
                        ?.label
                    }
                  </ReadonlyField>
                  <ReadonlyField label="申請人">
                    {repair.applicant}
                  </ReadonlyField>
                  <ReadonlyField label="問題描述">
                    {repair.description}
                  </ReadonlyField>
                </dl>
              </section>
              <section className="flex flex-col gap-2">
                <h3 className="text-h3 font-medium text-grayscale-opacity-900">
                  附件
                </h3>
                {repair.attachments.length === 0 ? (
                  <Dash />
                ) : (
                  <ul className="flex flex-col gap-2">
                    {repair.attachments.map((file) => (
                      <li
                        key={file}
                        className="flex items-center gap-2 text-body text-grayscale-opacity-900"
                      >
                        <FileLinesIcon className="size-4 text-grayscale-opacity-600" />
                        {file}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>
          </TabsContent>
        </Tabs>
      </Card>

      <Dialog open={adding} onOpenChange={setAdding}>
        <DialogContent closeLabel="關閉">
          <DialogHeader>
            <DialogTitle>{'新增處理紀錄'}</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="record-action" required>
                  動作
                </FieldLabel>
                <Select
                  items={RECORD_ACTIONS}
                  value={action}
                  onValueChange={setAction}
                >
                  <SelectTrigger
                    id="record-action"
                    placeholder="請選擇動作"
                  />
                  <SelectContent>
                    {RECORD_ACTIONS.map((a) => (
                      <SelectItem key={a.value} value={a.value}>
                        <SelectItemText>{a.label}</SelectItemText>
                        <SelectItemCheck />
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field data-invalid={noteInvalid ? 'true' : undefined}>
                <FieldLabel htmlFor="record-note" required>
                  說明
                </FieldLabel>
                <FieldContent>
                  <Textarea
                    id="record-note"
                    required
                    rows={4}
                    value={note}
                    aria-invalid={noteInvalid || undefined}
                    onChange={(e) => setNote(e.target.value)}
                    onBlur={() => setNoteTouched(true)}
                  />
                  {noteInvalid ? (
                    <FieldError
                      errors={[{ message: '請填寫處理說明' }]}
                    />
                  ) : null}
                </FieldContent>
              </Field>
            </FieldGroup>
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
              disabled={!action || note.trim() === ''}
              onClick={() => {
                if (!action || note.trim() === '') return;
                const now = new Date();
                const pad = (n: number) => String(n).padStart(2, '0');
                onAddRecord(repair.id, {
                  id: `${repair.id}-${now.getTime()}`,
                  time: `${now.getFullYear()}/${pad(now.getMonth() + 1)}/${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`,
                  handler: '黃柏翰',
                  action,
                  note: note.trim(),
                });
                toastManager.add({
                  type: 'success',
                  title: '已新增處理紀錄',
                });
                setAdding(false);
              }}
            >
              新增
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
