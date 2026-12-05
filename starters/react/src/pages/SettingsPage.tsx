import { Button } from '@/components/button/Button';
import { Card } from '@/components/card/Card';
import { Checkbox } from '@/components/checkbox/Checkbox';
import {
  Editable,
  EditableDisplay,
  EditableInput,
} from '@/components/editable/Editable';
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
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
import { Textarea } from '@/components/textarea/Textarea';
import { toastManager } from '@/components/toast/Toast';
import { useIsMobile } from '@/hooks/useIsMobile';
import { AngleLeftSolidIcon } from '@/icons/AngleLeftSolidIcon';
import { cn } from '@/lib/utils';
import { type ReactNode, useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { UnsavedDialog } from '../components/UnsavedDialog';
import { AppShell } from '../components/layout/AppShell';
import { PEOPLE } from '../data/repairs';
import { useUnsavedGuard } from '../lib/useUnsavedGuard';

type Settings = {
  owner: string | null;
  hours: string;
  hint: string;
  notifyApplicant: boolean;
  notifyOwner: boolean;
};
type CategorySetting = { id: string; name: string } & Settings;

const NAMES = [
  '空調',
  '電腦設備',
  '網路',
  '水電',
  '照明',
  '影印機',
  '投影設備',
  '門禁',
  '電梯',
  '消防設備',
  '家具',
  '清潔',
  '飲水機',
  '其他',
];
const INITIAL: CategorySetting[] = NAMES.map((name, i) => ({
  id: `c${i + 1}`,
  name,
  owner: PEOPLE[i % PEOPLE.length]!,
  hours: i % 3 === 0 ? '4' : '24',
  hint: '',
  notifyApplicant: true,
  notifyOwner: i % 2 === 0,
}));

const OWNER_ITEMS = PEOPLE.map((p) => ({ value: p, label: p }));
const HOUR_ITEMS = [
  { value: '2', label: '2 小時' },
  { value: '4', label: '4 小時' },
  { value: '24', label: '1 個工作天' },
  { value: '72', label: '3 個工作天' },
];

const settingsOf = (c: CategorySetting): Settings => ({
  owner: c.owner,
  hours: c.hours,
  hint: c.hint,
  notifyApplicant: c.notifyApplicant,
  notifyOwner: c.notifyOwner,
});

/**
 * 系統設定 › 報修類別：主從式（vd-rules/patterns/settings-page.md A、左右無關聯 → 兩張卡片、間距 10）。
 * - 兩張卡片都撐滿到畫面底部 16，各自在卡片裡捲動（app-shell.md fill side-by-side）。
 * - 右側：項目名稱就地改名 → 說明區塊 → 區塊標題列右側［取消］［儲存］；有未儲存的變更時切項目、點側欄、關閉分頁都先確認。
 * - 手機：拆成兩層，先清單、點一項進入設定（responsive.md 設定頁）。
 * - 左側項目沒有拖曳排序；需要排序時照 components/sortable-list.md 加把手。
 */
export function SettingsPage() {
  const isMobile = useIsMobile();
  const [categories, setCategories] = useState(INITIAL);
  const [selectedId, setSelectedId] = useState(INITIAL[0]!.id);
  const [mobileView, setMobileView] = useState<'list' | 'detail'>(
    'list',
  );
  const [query, setQuery] = useState('');
  const selected =
    categories.find((c) => c.id === selectedId) ?? categories[0]!;
  const [draft, setDraft] = useState<Settings>(settingsOf(selected));

  const dirty =
    JSON.stringify(draft) !== JSON.stringify(settingsOf(selected));
  const { requestLeave, dialogProps } = useUnsavedGuard(dirty);

  function select(id: string) {
    requestLeave(() => {
      const next = categories.find((c) => c.id === id);
      if (!next) return;
      setSelectedId(id);
      setDraft(settingsOf(next));
      setMobileView('detail');
    });
  }

  function save() {
    setCategories((prev) =>
      prev.map((c) =>
        c.id === selected.id ? { ...c, ...draft } : c,
      ),
    );
    toastManager.add({ type: 'success', title: '已儲存' });
  }

  function rename(name: string) {
    const trimmed = name.trim();
    if (!trimmed || trimmed === selected.name) return;
    setCategories((prev) =>
      prev.map((c) =>
        c.id === selected.id ? { ...c, name: trimmed } : c,
      ),
    );
    toastManager.add({ type: 'success', title: '已重新命名' });
  }

  const visible = categories.filter((c) =>
    c.name.includes(query.trim()),
  );

  const list = (
    <Card className="flex min-h-0 shrink-0 flex-col md:w-60">
      <div className="flex flex-col gap-4 px-6 pt-4 pb-4">
        <h2 className="text-body font-medium text-grayscale-opacity-900">
          報修類別
        </h2>
        {/* 項目超過 10 個時加搜尋（settings-page.md masterList.search） */}
        <SearchBar
          placeholder="搜尋類別"
          value={query}
          onChange={setQuery}
          aria-label="搜尋類別"
        />
      </div>
      {/* 捲動層：清單很長時只捲這裡，右邊設定不動 */}
      <ul className="flex min-h-0 flex-1 flex-col gap-1 overflow-auto px-6 pb-4">
        {visible.map((c) => {
          const active =
            c.id === selected.id &&
            !(isMobile && mobileView === 'list');
          return (
            <li key={c.id}>
              <button
                type="button"
                aria-current={active ? 'true' : undefined}
                onClick={() =>
                  c.id === selected.id
                    ? setMobileView('detail')
                    : select(c.id)
                }
                className={cn(
                  'flex h-9 w-full items-center rounded px-2 text-left text-body transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
                  active
                    ? 'bg-primary-50 font-medium text-primary-500'
                    : 'bg-grayscale-opacity-100 text-grayscale-opacity-800 hover:bg-grayscale-opacity-200',
                )}
              >
                <span className="truncate">{c.name}</span>
              </button>
            </li>
          );
        })}
        {visible.length === 0 ? (
          <li className="py-6 text-center text-body text-grayscale-opacity-600">
            找不到符合的類別
          </li>
        ) : null}
      </ul>
    </Card>
  );

  const detail = (
    <Card className="flex min-h-0 min-w-0 flex-1 flex-col">
      {isMobile ? (
        <div className="flex h-12 shrink-0 items-center border-b border-grayscale-opacity-200 px-2">
          <Button
            variant="text"
            theme="default"
            onClick={() => requestLeave(() => setMobileView('list'))}
          >
            <AngleLeftSolidIcon
              data-icon="inline-start"
              className="size-5"
            />
            報修類別
          </Button>
        </div>
      ) : null}
      {/* 捲動層：設定內容很長時只捲右邊 */}
      <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-auto p-4 md:p-6">
        <div className="flex flex-col gap-3">
          {/* 項目名稱：點了直接改名（detailHeader.title；VD 沒有鉛筆圖示，用 Editable 就地編輯，gaps.md） */}
          <Editable
            key={selected.id}
            value={selected.name}
            onCommit={rename}
            placeholder="類別名稱"
            className="w-fit max-w-full"
          >
            <EditableDisplay
              aria-label={`類別名稱：${selected.name}，按一下改名`}
              className="text-h2 font-medium text-grayscale-opacity-900"
            />
            <EditableInput
              aria-label="類別名稱"
              className="text-h2"
            />
          </Editable>
          <p className="rounded bg-grayscale-opacity-100 px-3 py-2 text-body text-grayscale-opacity-600">
            報修人選這個類別時，報修單會自動指派給預設負責人，超過處理時限會提醒負責人。
          </p>
        </div>

        <FieldSet>
          <div className="flex items-center justify-between gap-4">
            <FieldLegend className="text-h3 font-medium text-grayscale-opacity-900">
              處理設定
            </FieldLegend>
            {/* ［取消］［儲存］在區塊標題列右側；有變更才啟用（settings-page.md detail.save） */}
            <div className="flex shrink-0 gap-2">
              <Button
                variant="default"
                theme="default"
                disabled={!dirty}
                onClick={() => setDraft(settingsOf(selected))}
              >
                取消
              </Button>
              <Button
                theme="primary"
                disabled={!dirty}
                onClick={save}
              >
                儲存
              </Button>
            </div>
          </div>
          <FieldGroup>
            <Row id="setting-owner" label="預設負責人">
              <Select
                items={OWNER_ITEMS}
                value={draft.owner}
                onValueChange={(v) =>
                  setDraft((d) => ({
                    ...d,
                    owner: v,
                  }))
                }
              >
                <SelectTrigger
                  id="setting-owner"
                  placeholder="請選擇負責人"
                />
                <SelectContent>
                  {OWNER_ITEMS.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      <SelectItemText>{o.label}</SelectItemText>
                      <SelectItemCheck />
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Row>
            <Row id="setting-hours" label="處理時限">
              <Select
                items={HOUR_ITEMS}
                value={draft.hours}
                onValueChange={(v) =>
                  setDraft((d) => ({ ...d, hours: String(v) }))
                }
              >
                <SelectTrigger id="setting-hours" />
                <SelectContent>
                  {HOUR_ITEMS.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      <SelectItemText>{o.label}</SelectItemText>
                      <SelectItemCheck />
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Row>
            <Row
              id="setting-hint"
              label="填寫提示"
              description="報修人選這個類別時，顯示在「問題描述」下方。"
            >
              <Textarea
                id="setting-hint"
                placeholder="例：請寫出冷氣的位置與編號"
                value={draft.hint}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, hint: e.target.value }))
                }
              />
            </Row>
            <Field orientation="responsive">
              <FieldLabel id="setting-notify-label">通知</FieldLabel>
              <FieldContent>
                <div
                  role="group"
                  aria-labelledby="setting-notify-label"
                  className="flex flex-col gap-4"
                >
                  <Field orientation="horizontal" className="w-auto">
                    <Checkbox
                      id="notify-applicant"
                      checked={draft.notifyApplicant}
                      onCheckedChange={(v) =>
                        setDraft((d) => ({
                          ...d,
                          notifyApplicant: Boolean(v),
                        }))
                      }
                    />
                    <FieldLabel htmlFor="notify-applicant">
                      狀態改變時通知報修人
                    </FieldLabel>
                  </Field>
                  <Field orientation="horizontal" className="w-auto">
                    <Checkbox
                      id="notify-owner"
                      checked={draft.notifyOwner}
                      onCheckedChange={(v) =>
                        setDraft((d) => ({
                          ...d,
                          notifyOwner: Boolean(v),
                        }))
                      }
                    />
                    <FieldLabel htmlFor="notify-owner">
                      有新報修單時通知負責人
                    </FieldLabel>
                  </Field>
                </div>
              </FieldContent>
            </Field>
          </FieldGroup>
        </FieldSet>
      </div>
    </Card>
  );

  return (
    <AppShell header={<PageHeader title="系統設定" />}>
      {isMobile ? (
        mobileView === 'list' ? (
          list
        ) : (
          detail
        )
      ) : (
        // 左右兩張卡片算同一個 section：外層撐滿，兩張各自捲動（app-shell.md fill side-by-side）
        <div className="flex min-h-0 flex-1 gap-2.5">
          {list}
          {detail}
        </div>
      )}
      <UnsavedDialog {...dialogProps} />
    </AppShell>
  );
}

/** 欄位：桌機 Label 在左寬 100、手機在上（components/form.md） */
function Row({
  id,
  label,
  description,
  children,
}: {
  id: string;
  label: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <Field orientation="responsive">
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <FieldContent className="@md/field-group:max-w-[450px]">
        {children}
        {description ? (
          <FieldDescription>{description}</FieldDescription>
        ) : null}
      </FieldContent>
    </Field>
  );
}
