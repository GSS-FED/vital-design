import { Alert, AlertTitle } from '@/components/alert/Alert';
import { Button } from '@/components/button/Button';
import { Card } from '@/components/card/Card';
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/field/Field';
import { Input } from '@/components/input/input/Input';
import {
  RadioGroup,
  RadioGroupItem,
} from '@/components/radio-group/RadioGroup';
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
import { CircleExclamationSolidIcon } from '@/icons/CircleExclamationSolidIcon';
import { FileArrowUpSolidIcon } from '@/icons/FileArrowUpSolidIcon';
import { FileLinesIcon } from '@/icons/FileLinesIcon';
import {
  type ChangeEvent,
  type ReactNode,
  useRef,
  useState,
} from 'react';
import { PageHeader } from '../components/PageHeader';
import { UnsavedDialog } from '../components/UnsavedDialog';
import { AppShell } from '../components/layout/AppShell';
import {
  CATEGORIES,
  type Category,
  type Repair,
  URGENCY,
  type Urgency,
} from '../data/repairs';
import { navigate } from '../lib/router';
import { useUnsavedGuard } from '../lib/useUnsavedGuard';

const CATEGORY_ITEMS = CATEGORIES.map((c) => ({
  value: c,
  label: c,
}));

type Form = {
  equipment: string;
  category: Category | null;
  location: string;
  description: string;
  urgency: Urgency;
};
type ErrorKey = 'equipment' | 'category' | 'location' | 'description';

const EMPTY: Form = {
  equipment: '',
  category: null,
  location: '',
  description: '',
  urgency: 'low',
};

const MESSAGES: Record<ErrorKey, string> = {
  equipment: '請填寫設備名稱',
  category: '請選擇類別',
  location: '請填寫設備所在地點',
  description: '請描述問題，方便維修人員判斷',
};

function validate(form: Form) {
  const errors: Partial<Record<ErrorKey, string>> = {};
  if (!form.equipment.trim()) errors.equipment = MESSAGES.equipment;
  if (!form.category) errors.category = MESSAGES.category;
  if (!form.location.trim()) errors.location = MESSAGES.location;
  if (!form.description.trim())
    errors.description = MESSAGES.description;
  return errors;
}

/** 欄位（components/form.md：桌機 Label 在左寬 100；手機 Label 在上、欄位撐滿，responsive.md 表單頁） */
function Row({
  id,
  label,
  required,
  error,
  description,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <Field
      orientation="responsive"
      data-invalid={error ? 'true' : undefined}
    >
      <FieldLabel htmlFor={id} required={required}>
        {label}
      </FieldLabel>
      <FieldContent className="@md/field-group:max-w-[450px]">
        {children}
        {error ? (
          <FieldError errors={[{ message: error }]} />
        ) : description ? (
          <FieldDescription>{description}</FieldDescription>
        ) : null}
      </FieldContent>
    </Field>
  );
}

export function RepairCreatePage({
  onCreate,
}: {
  onCreate: (repair: Omit<Repair, 'id' | 'no'>) => string;
}) {
  const [form, setForm] = useState<Form>(EMPTY);
  const [files, setFiles] = useState<string[]>([]);
  const [errors, setErrors] = useState<
    Partial<Record<ErrorKey, string>>
  >({});
  const [showSummary, setShowSummary] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  const dirty =
    JSON.stringify(form) !== JSON.stringify(EMPTY) ||
    files.length > 0;
  // 點側欄、瀏覽器返回、關閉分頁也要攔（settings-page.md unsavedGuard）
  const { requestLeave, dialogProps } = useUnsavedGuard(dirty);

  function update<K extends keyof Form>(key: K, value: Form[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as ErrorKey];
        return next;
      });
    }
  }

  /** 離開欄位後驗證（form.md error.timing） */
  function blur(key: ErrorKey) {
    const message = validate(form)[key];
    setErrors((prev) => ({ ...prev, [key]: message }));
  }

  function leave() {
    requestLeave(() => navigate('/repairs', { force: true }));
  }

  function submit() {
    const next = validate(form);
    setErrors(next);
    const first = (Object.keys(MESSAGES) as ErrorKey[]).find(
      (k) => next[k],
    );
    if (first) {
      setShowSummary(true);
      const el = document.getElementById(`repair-${first}`);
      el?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      el?.focus({ preventScroll: true });
      return;
    }
    setShowSummary(false);
    const id = onCreate({
      equipment: form.equipment.trim(),
      category: form.category as Category,
      location: form.location.trim(),
      description: form.description.trim(),
      urgency: form.urgency,
      attachments: files,
      statusId: 'pending',
      assignee: null,
      applicant: '黃柏翰',
      appliedAt: '2026/11/24',
      records: [],
    });
    toastManager.add({ type: 'success', title: '已送出報修單' });
    navigate(`/repairs/${id}`, { force: true }); // 已送出，不用再問
  }

  function addFiles(event: ChangeEvent<HTMLInputElement>) {
    const names = Array.from(event.currentTarget.files ?? []).map(
      (f) => f.name,
    );
    setFiles((prev) => [
      ...prev,
      ...names.filter((n) => !prev.includes(n)),
    ]);
    event.currentTarget.value = '';
  }

  return (
    <AppShell
      topBar="none"
      header={
        <PageHeader
          title="新增報修"
          back={{ label: '報修單', onBack: leave }}
          mobileActions={
            <Button variant="default" theme="default" onClick={leave}>
              取消
            </Button>
          }
          actions={
            <>
              <Button
                size="lg"
                variant="default"
                theme="default"
                onClick={leave}
              >
                取消
              </Button>
              <Button size="lg" theme="primary" onClick={submit}>
                送出
              </Button>
            </>
          }
        />
      }
    >
      {showSummary && Object.values(errors).some(Boolean) ? (
        <div className="pointer-events-none fixed top-16 right-0 left-0 z-30 flex justify-center md:left-(--sidebar-width)">
          <Alert
            role="alert"
            className="pointer-events-auto w-auto px-4 py-2"
          >
            <CircleExclamationSolidIcon className="text-destructive" />
            <AlertTitle className="text-body text-destructive">
              有必填欄位未填寫
            </AlertTitle>
          </Alert>
        </div>
      ) : null}

      {/* 單一 section 撐滿：卡片下緣固定離畫面底部 16，表單長時在卡片裡捲動（app-shell.md fill；手機整頁捲） */}
      <Card className="flex-1 md:min-h-0 md:overflow-auto">
        <form
          noValidate
          className="flex max-w-[800px] flex-col gap-8 p-4 md:p-6 md:pl-8"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <FieldSet>
            <FieldLegend className="text-h3 font-medium text-grayscale-opacity-900">
              基本資料
            </FieldLegend>
            <FieldGroup>
              <Row
                id="repair-equipment"
                label="設備名稱"
                required
                error={errors.equipment}
              >
                <Input
                  id="repair-equipment"
                  required
                  placeholder="例：3F 會議室冷氣"
                  value={form.equipment}
                  aria-invalid={errors.equipment ? true : undefined}
                  onChange={(e) =>
                    update('equipment', e.target.value)
                  }
                  onBlur={() => blur('equipment')}
                />
              </Row>
              <Row
                id="repair-category"
                label="類別"
                required
                error={errors.category}
              >
                <Select
                  items={CATEGORY_ITEMS}
                  value={form.category}
                  onValueChange={(v) => update('category', v)}
                >
                  <SelectTrigger
                    id="repair-category"
                    placeholder="請選擇類別"
                    aria-invalid={errors.category ? true : undefined}
                  />
                  <SelectContent>
                    {CATEGORY_ITEMS.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        <SelectItemText>{c.label}</SelectItemText>
                        <SelectItemCheck />
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Row>
              <Row
                id="repair-location"
                label="地點"
                required
                error={errors.location}
              >
                <Input
                  id="repair-location"
                  required
                  placeholder="例：總部 3F 大會議室"
                  value={form.location}
                  aria-invalid={errors.location ? true : undefined}
                  onChange={(e) => update('location', e.target.value)}
                  onBlur={() => blur('location')}
                />
              </Row>
              <Field orientation="responsive">
                <FieldLabel id="repair-urgency-label" required>
                  緊急程度
                </FieldLabel>
                <FieldContent>
                  <RadioGroup
                    aria-labelledby="repair-urgency-label"
                    className="flex w-auto flex-wrap gap-4"
                    value={form.urgency}
                    onValueChange={(v) =>
                      update('urgency', v as Urgency)
                    }
                  >
                    {URGENCY.map((u) => (
                      <Field
                        key={u.value}
                        orientation="horizontal"
                        className="w-auto"
                      >
                        <RadioGroupItem
                          id={`urgency-${u.value}`}
                          value={u.value}
                        />
                        <FieldLabel htmlFor={`urgency-${u.value}`}>
                          {u.label}
                        </FieldLabel>
                      </Field>
                    ))}
                  </RadioGroup>
                  <FieldDescription>
                    特急：影響營運或安全，維修人員會在 2
                    小時內聯絡你。
                  </FieldDescription>
                </FieldContent>
              </Field>
              <Row
                id="repair-description"
                label="問題描述"
                required
                error={errors.description}
                description="請說明故障情形、發生時間，以及是否還能使用。"
              >
                <Textarea
                  id="repair-description"
                  required
                  rows={5}
                  value={form.description}
                  aria-invalid={errors.description ? true : undefined}
                  onChange={(e) =>
                    update('description', e.target.value)
                  }
                  onBlur={() => blur('description')}
                />
              </Row>
            </FieldGroup>
          </FieldSet>

          <FieldSet>
            <FieldLegend className="text-h3 font-medium text-grayscale-opacity-900">
              附件
            </FieldLegend>
            {/* 附件拖放區＋已上傳清單（form-page.md attachments）。VD 沒有上傳元件，待補。 */}
            <div className="flex max-w-[560px] flex-col gap-3">
              <div
                className="flex flex-col items-center justify-center gap-2 rounded-sm border border-dashed border-input px-4 py-6 text-center"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const names = Array.from(e.dataTransfer.files).map(
                    (f) => f.name,
                  );
                  setFiles((prev) => [
                    ...prev,
                    ...names.filter((n) => !prev.includes(n)),
                  ]);
                }}
              >
                <FileArrowUpSolidIcon className="size-6 text-grayscale-opacity-400" />
                <p className="text-body text-grayscale-opacity-600">
                  拖放檔案到這裡，或
                </p>
                <Button
                  type="button"
                  variant="default"
                  theme="default"
                  onClick={() => fileInput.current?.click()}
                >
                  選擇檔案
                </Button>
                <p className="text-caption-1 text-grayscale-opacity-600">
                  支援 JPG、PNG、PDF，單檔 10 MB 以內
                </p>
                <input
                  ref={fileInput}
                  type="file"
                  multiple
                  accept=".jpg,.jpeg,.png,.pdf"
                  className="sr-only"
                  tabIndex={-1}
                  aria-hidden
                  onChange={addFiles}
                />
              </div>
              {files.length > 0 ? (
                <ul className="flex flex-col gap-2">
                  {files.map((name) => (
                    <li
                      key={name}
                      className="flex items-center gap-3 text-body"
                    >
                      <FileLinesIcon className="size-4 text-grayscale-opacity-600" />
                      <span className="min-w-0 flex-1 truncate text-grayscale-opacity-900">
                        {name}
                      </span>
                      <span className="text-caption-1 text-success-500">
                        成功上傳
                      </span>
                      <Button
                        type="button"
                        variant="text"
                        theme="alarm"
                        aria-label={`刪除 ${name}`}
                        onClick={() =>
                          setFiles((prev) =>
                            prev.filter((f) => f !== name),
                          )
                        }
                      >
                        刪除
                      </Button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </FieldSet>
          {/* 手機：［送出］整寬放在內容最後（BizForm；是否固定在畫面底部待設計決定，Notion J5） */}
          <Button
            type="submit"
            theme="primary"
            size="lg"
            className="w-full md:hidden"
          >
            送出
          </Button>
        </form>
      </Card>

      <UnsavedDialog {...dialogProps} />
    </AppShell>
  );
}
