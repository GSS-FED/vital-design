import { ToastProvider } from '@/components/toast/Toast';
import { TooltipProvider } from '@/components/tooltip/Tooltip';
import { useState } from 'react';
import {
  REPAIRS,
  type Repair,
  type RepairRecord,
} from './data/repairs';
import { usePath } from './lib/router';
import { ErrorPage } from './pages/ErrorPage';
import { PlaceholderPage } from './pages/PlaceholderPage';
import { RepairCreatePage } from './pages/RepairCreatePage';
import { RepairDetailPage } from './pages/RepairDetailPage';
import { RepairListPage } from './pages/RepairListPage';
import { SettingsPage } from './pages/SettingsPage';

export function App() {
  const path = usePath();
  const [repairs, setRepairs] = useState<Repair[]>(REPAIRS);

  function assign(ids: string[], person: string) {
    setRepairs((prev) =>
      prev.map((r) =>
        ids.includes(r.id)
          ? {
              ...r,
              assignee: person,
              statusId:
                r.statusId === 'pending' ||
                r.statusId === 'unassigned'
                  ? 'processing'
                  : r.statusId,
            }
          : r,
      ),
    );
  }

  function remove(ids: string[]) {
    setRepairs((prev) => prev.filter((r) => !ids.includes(r.id)));
  }

  function addRecord(id: string, record: RepairRecord) {
    setRepairs((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, records: [...r.records, record] } : r,
      ),
    );
  }

  function close(id: string) {
    setRepairs((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, statusId: 'closed' } : r,
      ),
    );
  }

  function create(input: Omit<Repair, 'id' | 'no'>) {
    const seq = repairs.length + 1;
    const id = `r${Date.now()}`;
    const no = `RP20261124${String(seq).padStart(2, '0')}`;
    setRepairs((prev) => [{ ...input, id, no }, ...prev]);
    return id;
  }

  let page;
  if (path === '/repairs') {
    page = (
      <RepairListPage
        repairs={repairs}
        onAssign={assign}
        onDelete={remove}
      />
    );
  } else if (path === '/repairs/new') {
    page = <RepairCreatePage onCreate={create} />;
  } else if (path.startsWith('/repairs/')) {
    const id = path.slice('/repairs/'.length);
    page = (
      <RepairDetailPage
        key={id}
        repair={repairs.find((r) => r.id === id)}
        onAddRecord={addRecord}
        onClose={close}
      />
    );
  } else if (path === '/equipment') {
    page = (
      <PlaceholderPage
        title="設備管理"
        cardTitle="設備清單"
        message="設備管理功能規劃中，之後會在這裡列出所有可報修的設備。"
      />
    );
  } else if (path === '/settings') {
    page = <SettingsPage />;
  } else if (path === '/home') {
    page = (
      <PlaceholderPage
        title="首頁"
        cardTitle="待辦事項"
        message="首頁功能規劃中，之後會在這裡顯示你的待辦與報修概況。"
      />
    );
  } else if (path === '/forbidden') {
    page = <ErrorPage kind="403" />;
  } else {
    page = <ErrorPage kind="404" />;
  }

  // 操作結果的 Toast：畫面頂部中央、頁首（60）下方 8px（vd-rules/components/feedback.md toast.position）
  return (
    <ToastProvider className="top-[68px]">
      <TooltipProvider>{page}</TooltipProvider>
    </ToastProvider>
  );
}
