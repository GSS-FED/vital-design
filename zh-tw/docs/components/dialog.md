# Dialog

> 用於確認操作、讓使用者做出選擇或填寫簡短表單的模態對話框。

## 預覽

```tsx
import { Button } from '@/components/ui/Button';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/Dialog';
import {
  Field,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/Field';
import { Input } from '@/components/ui/Input';

export function DialogExample() {
  return (
    <Dialog>
      <DialogTrigger render={<Button>Add member</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add member</DialogTitle>
          <DialogDescription>
            We will email an invitation to join this workspace.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="dialog-member-name" required>
                Name
              </FieldLabel>
              <Input
                id="dialog-member-name"
                placeholder="Wendy Lee"
                required
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="dialog-member-email" required>
                Email
              </FieldLabel>
              <Input
                id="dialog-member-email"
                type="email"
                placeholder="name@example.com"
                required
              />
            </Field>
          </FieldGroup>
        </DialogBody>
        <DialogFooter>
          <DialogClose
            render={<Button theme="default">Cancel</Button>}
          />
          <DialogClose
            render={<Button theme="primary">Add</Button>}
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

## 用法

`Dialog` 建立在 Base UI Dialog 上。在 root 裡、觸發器旁邊放 `DialogContent`：它會畫出 portal、backdrop、viewport 與 popup。標題列、標題、說明、內文與頁尾都組在它裡面，標題和說明才會對輔助科技保持可及。

`DialogContent` 會在標題列右上角畫出 ✕。這個 ✕ 畫在 popup 的最後面，所以打開對話框時焦點會落在第一個表單欄位；沒有欄位時落在頁尾第一個按鈕。不要再把 `DialogClose` 圖示放進 `DialogHeader`；要隱藏 ✕ 時傳 `showCloseButton={false}`。頁尾的取消按鈕用 Default 按鈕（`theme="default"`），放在主要動作左邊。

## 尺寸

```tsx
import { Button } from '@/components/ui/Button';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/Dialog';

const sizes = ['small', 'medium', 'large', 'max'] as const;

export function DialogSizesExample() {
  return (
    <div className="flex flex-wrap gap-3">
      {sizes.map((size) => (
        <Dialog key={size}>
          <DialogTrigger
            render={<Button className="capitalize">{size}</Button>}
          />
          <DialogContent size={size}>
            <DialogHeader>
              <DialogTitle className="capitalize">
                {size} dialog
              </DialogTitle>
            </DialogHeader>
            <DialogBody>
              Dialog popup width is controlled by the size prop.
            </DialogBody>
            <DialogFooter>
              <DialogClose
                render={<Button theme="default">Close</Button>}
              />
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
```

| 尺寸       | 最大寬度   | 用途                 |
| -------- | ------ | ------------------ |
| `small`  | 360px  | 訊息，或一到兩個欄位         |
| `medium` | 600px  | 一般表單、帶說明的設定、單一清單選取 |
| `large`  | 800px  | 較長的表單，或表單加小表格      |
| `max`    | 1200px | 多步驟流程或左右雙欄         |

對話框與視窗左、右、上保留 40px，下方保留 60px；視窗不夠大時撐滿到這個邊界，只有 `DialogBody` 會捲動。

## 結構

```tsx
<Dialog>
  <DialogTrigger />
  <DialogContent>
    <DialogHeader>
      <DialogTitle />
      <DialogDescription />
    </DialogHeader>
    <DialogBody />
    <DialogFooter />
  </DialogContent>
</Dialog>
```

`DialogContent` 是下面這些分開部分的簡寫。其中一個部分需要自己的 props 時（例如 `DialogPortal` 的 `container`），改用分開的部分：

```tsx
<DialogPortal>
  <DialogBackdrop />
  <DialogViewport>
    <DialogPopup>{/* header, body, footer */}</DialogPopup>
  </DialogViewport>
</DialogPortal>
```

## Props

`Dialog` 接受 Base UI `Dialog.Root` 的 props，包含 `open`、`defaultOpen`、`onOpenChange`、`modal` 與 `disablePointerDismissal`。

### DialogContent

`DialogPopup` 接受相同的 props。

| Prop              | 型別                                        | 預設值        | 說明                       |
| ----------------- | ----------------------------------------- | ---------- | ------------------------ |
| `size`            | `'small' \| 'medium' \| 'large' \| 'max'` | `'medium'` | 控制最大寬度                   |
| `showCloseButton` | `boolean`                                 | `true`     | 在標題列右上角畫出 ✕              |
| `closeLabel`      | `string`                                  | `'Close'`  | ✕ 的 `aria-label`，例如 `關閉` |
| `className`       | `string`                                  | -          | 額外的 CSS class            |
| `children`        | `ReactNode`                               | -          | 對話框內容與子部分                |

popup 帶有 `data-slot="dialog-content"`（組 `DialogPopup` 時是 `dialog-popup`），以及值為尺寸的 `data-size`，預設的 `medium` 也會寫出。

### DialogClose

| Prop         | 型別          | 預設值       | 說明           |
| ------------ | ----------- | --------- | ------------ |
| `children`   | `ReactNode` | -         | 可選的自訂關閉按鈕內容  |
| `render`     | `ReactNode` | -         | 把自訂元素渲染成關閉按鈕 |
| `aria-label` | `string`    | `'Close'` | 預設圖示按鈕的無障礙標籤 |

## 無障礙

popup 裡一定要放 `DialogTitle`。對話框需要額外脈絡時加上 `DialogDescription`，破壞性或無法復原的動作要在頁尾寫清楚。
