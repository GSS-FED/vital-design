# Vittal Design 開發規範

本文件定義 @fed/vital-design 專案的開發規範，供 AI 助手遵循。

## 品牌命名

- 正式品牌為 **Vittal Design**。雙 `t` 是刻意的品牌拼法，校對、翻譯或自動修正時都不得改成 `Vital Design`。
- 中英文文件、介面、範例文字與產品描述一律使用 `Vittal Design`。設計系統全名為 `Vittal Design System`，中文寫作 `Vittal Design 設計系統`，縮寫為 `VD`。
- 保留既有技術識別名稱與網址，包括 repo、套件、registry namespace、CLI、Skills、preset、import 路徑、程式碼識別字與章節錨點。例如 `@fed/vital-design`、`@vital-design/button`、`vital-design-app`、`use-vital-design`、`vitalThemeCssVars` 和 `https://vittal.design/r` 均維持原樣。
- 擴充既有套件或工具時沿用原有命名空間。全新且獨立的專案或 repo 如需品牌前綴，使用 `vittal-design-*`。

## 元件檔案結構

每個新元件必須遵循以下結構：

```
src-v2/components/component-name/
├── ComponentName.tsx         # 主要元件實作（Props 類型 inline export 於此）
├── ComponentName.test.tsx    # Vitest 測試
├── ComponentName.vrt.test.tsx # 互動後狀態的截圖（需要時）
└── examples/                 # 文件範例，每檔一個 <Name><Variant>Example（見 add-docs skill）
```

> 元件 Props 類型一律放在主要 `.tsx` 檔頂部並 export。避免新增 component-level `types.ts`，因為 registry 安裝時會變成 shared lib 檔案；跨檔案需要共用型別時，從元件檔本身 import type。

## 程式碼風格

### Tailwind CSS

- 使用 `cn()` 工具函數合併類名
- 優先使用設計系統定義的顏色（primary, grayscale, success 等）
- 避免硬編碼顏色值
- **新元件禁止使用 `styled-components`**（`ActionInfiniteList` 因歷史因素使用，屬例外；新增元件一律 Tailwind + CSS variables）

```typescript
// 正確
className={cn('bg-primary-500', 'text-white', className)}

// 錯誤
className="bg-blue-500 text-white"
```

### Import 順序

由 `@trivago/prettier-plugin-sort-imports` 自動排序（`pnpm run format` 套用）：

1. **`@/` 別名 + 外部套件**（同一群組，整體按字母排序；`@` 排在字母前，所以 `@/` 通常在最前）
2. **相對路徑**（`./`, `../`）以空行與上方分隔

```typescript
// 實際排序範例（Prettier 自動產生）
import { CheckIcon } from '@/icons/CheckIcon';
import { cn } from '@/lib/utils';
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import type { CSSProperties, ReactNode } from 'react';
```

> 不要手動調整 import 順序，執行 `pnpm run format` 讓 Prettier 自動排序。

### 類型導入

使用 `import type` 語法導入純類型：

```typescript
import type { ComponentProps } from 'react';
```

### Icon 導入

元件源碼禁止 barrel import，必須指定完整路徑。原因：shadcn CLI 分發元件時只複製 `files` 陣列明確列出的檔案，無法解析 barrel（`index.tsx`）背後實際 re-export 了哪些圖示，完整路徑讓 CLI 能精確追蹤依賴。registry 安裝時 icons 會落在 `src/components/icons/*`；元件 registryDependencies 應列精確的 `@vital-design/icon-*`，不要用整包 `@vital-design/vital-icons`。stories / test 檔案不走 registry 分發，不受此限。

```typescript
// 正確（元件源碼）
import { CheckIcon } from '@/icons/CheckIcon';

// 錯誤（元件源碼）
import { CheckIcon } from '@/icons';

// 允許（stories / tests）
import { CheckIcon, XmarkIcon } from '@/icons';
```

## 主題（Theme）

一般元件**不新增**全域亮暗色／品牌 `theme` prop；整體主題透過 `vital-theme` registry 的 CSS variables 統一處理（如 `var(--primary-500)`、`var(--grayscale-opacity-900)`）。（例外：`Button`、`LinkButton`、`SplitButton` 的 `theme` prop 用於按鈕語意色調 `primary` / `default` / `success` / `info` / `warning` / `alarm` / `dangerous`。）

## Primitive Library

- `src-v2/` 新增或重構元件若需要 headless primitive，預設使用 `@base-ui/react`
- `src/` 是 legacy npm 分發面，僅供既有專案相容維護；新元件不得新增到 `src/`
- 目前 package build 入口仍是 `src/index.tsx`，docs 與 registry 的新增元件說明以 `src-v2/` 為準
- 僅供 `src-v2/`、docs、registry 或 stories 使用的套件，根目錄 `package.json` 應維持在 `devDependencies`，避免 legacy npm package 對外帶出額外 runtime dependency；registry 安裝所需套件則由 `registry/*.ts` 的 `dependencies` 個別宣告
- `src-v2/styles/` 是 registry / docs 內部使用的 theme 資產，不是 npm package 公開 API；不要在 `package.json` exports 中暴露它
- 單行文字輸入使用 `Input` primitive；自訂輸入組合優先使用 `InputGroup` parts；按鈕群組優先使用 `ButtonGroup`。preset wrapper（如 `PasswordInput`、`SearchBar`、`SplitButton`）需維持既有 props。
- `src-v2` 元件使用 React 19 的 `ref` prop（搭配 `Ref<ComponentRef<...>>`），不要使用 `forwardRef` 或已棄用的 `ElementRef`。
- 檔案裡有呼叫 hook（`useState`、`useRender(` 等）時，第一行必須是 `'use client'`。裝進 Next.js 的 server component 否則會在 build 失敗。`src-v2/__tests__/use-client-hooks.test.ts` 會檢查元件、block 與 hook。
- `src-v2` component 只使用 named exports；不要新增 component default export。
- `Button` / `SplitButton` icon 使用 shadcn child-icon 形式：把 icon 或 spinner 放在 children，並在 icon 上加 `data-icon="inline-start"` 或 `data-icon="inline-end"`；不要新增 `icon` / `iconPlacement` props。Button label size 使用 `md` / `lg`；icon-only Button 使用 `icon-md` / `icon-lg`。
- 看起來像按鈕的連結使用 `LinkButton`（`Button.tsx` 同檔 export）；不要用 `<Button nativeButton={false} render={<a />}>`，Base UI 對非 `<button>` 元素一律加 `role="button"`，會破壞連結語意。
- `src-v2` 元件可以內部使用 `cva()`，但不要 export 原始 variants helper（例如 `buttonVariants`）。元件 default 應只由 component API 控制，避免 helper default 和 component default 漂移。公開 variant props 用 `CvaProps<VariantProps<typeof xVariants>>`（`@/lib/utils`）從 CVA 推導，不要手寫一份重複的 union，也不要把原始 `VariantProps` 交到 `*Props`（它含 `| null`）。`VariantProps<` 只出現在名為 `*Variants` 的 alias。`src-v2/__tests__/cva-props.test.ts` 會檢查。`CvaProps` 的 key 維持 optional；必填軸用 intersection 覆寫，內部軸 `Omit`，CVA 無法表達的限制（如 Button `text`/`ghost` 不能用 `dangerous`）再疊 discriminated union。
- v2 選擇類元件依互動方式拆分：`Select` 平面單選或多選下拉、`Combobox` 可搜尋輸入選擇、`Autocomplete` 自由輸入加建議清單、`Command` + `Popover` 階層路徑選擇配方、`DropdownMenu` 動作選單（不綁定表單值）。`Command` 也是公開 primitive，用於命令面板與自訂 searchable popup。
- `Item` 是內容列 primitive（media/title/description/actions），`size="list"` 對齊 select/list row 密度。不要把資料載入、搜尋、選取狀態塞進 `Item`；picker 用 `Select` / `Combobox` / `Command`，action menu 用 `DropdownMenu`。
- `Separator` 是共用分隔線 primitive。新 `src-v2` 元件不要再手寫 `div role="separator"`。
- `Pagination` 是無狀態的 navigation parts，預設使用 anchor；client-side 換頁以 `render={<button type="button" />}` 保留原生鍵盤行為。頁碼計算、跳頁、每頁筆數由使用端組合，不加入 primitive。

## data-slot 合約

對齊 shadcn 慣例，供消費端以 `data-slot` 隔離 Vittal Design 元件樣式，避免 Tailwind 影響 app 既有 markup。

### 命名

- Root：`data-slot="{component}"`（例：`button`、`card`）
- Subpart：`data-slot="{component}-{part}"`（例：`select-trigger`、`dialog-popup`）
- 透過 Base UI `useRender` 的 part 使用 `state.slot`（例：`link-button`、`item`）

### Tier 1 — 必須有 slot（強制）

- 每個 **exported、會 render 可樣式化 DOM** 的 part：trigger、content、item、backdrop、input、label 等
- Compound 元件的每個 public styled part（參考 `Button`、`Select`、`Field`）
- Preset wrapper（`SearchBar`、`PasswordInput`、`SplitButton`、`Spinner`）建議有 root slot（例：`search-bar`）；至少確保子 primitive 的 slot 可用

### Tier 2 — 禁止 passthrough

- **Trigger 等互動 part 不得** `const FooTrigger = Base.Trigger`；須包一層 component，從 props 接 `ref` 並加 `data-slot`（參考 `DialogTrigger`、`DropdownMenuTrigger`、`PopoverTrigger`、`SelectTrigger`）
- `@base-ui/react` 與 `cmdk` **不內建** `data-slot`；直接 re-export 不會自帶 slot

### Tier 3 — 可豁免

僅當 part **不產生可樣式化 DOM** 時可省略 slot：

- `Provider`（`TooltipProvider`、`ToastProvider`）
- 純 state `Root`（`Select`、`DropdownMenu` root — context only）
- `Portal` 僅轉發子樹、不增加包裝元素時（`ToastPortal`、`DialogPortal`）

**不應豁免**：有自訂 `className`、出現在 UI 樹中、或消費端可能單獨套樣式的節點。

### 命名注意

- `FieldTitle` 應使用 `field-title`，不可重用 `field-label`
- `InputGroupButton` 沿用子元件 `button` slot 可接受

### 樣式撰寫

- 元件內部 targeting 子元素用 `[&_[data-slot=part-name]]`，不用 `[role=…]` 或 tag selector 鎖定可變 markup
- 由 prop 算出的 `data-*`（值是運算式，例如 `data-size={size}`、`data-variant={variant}`）寫在 `{...props}` **後面**，傳入的同名屬性不能蓋掉 class 所用的解析值。字面 `data-slot="…"` 留在展開前面，組合時傳入的 slot 才蓋得過預設值。`src-v2/__tests__/data-attr-order.test.ts` 會擋下寫反的順序

### 參考

- 消費端隔離用法：docs `getting-started/tailwind-setup` → Style isolation with data-slot
- 實作 checklist：`build-shadcn-ui` skill

## Registry 規範

### 依賴宣告

- `registryDependencies` 必須使用 `@vital-design/` 前綴
- 使用 `cn()` 的元件必須列出 `cn` 為 dependencies
- `dependencies` 必須和 item 檔案實際 import 的 npm 套件一致（`react`、`react-dom` 不列）；`registry:validate` 會檢查
- 版本範圍：預設不寫。shadcn 會略過專案已有的套件，寫了範圍則會重裝並改掉使用者的版本。只有上游新大版會讓元件壞掉的套件才寫（目前 `react-day-picker`、`@tanstack/react-table`、`react-resizable-panels`、`cmdk`），範圍必須和 `package.json` 相同。多個 item 共用的套件（`@base-ui/react`、`cn`、`class-variance-authority`）不寫
- 沒寫範圍的套件出新大版由 `registry:smoke` 發現

### 元件類型

| 類型                 | 用途                                            | 檔案位置                              |
| -------------------- | ----------------------------------------------- | ------------------------------------- |
| `registry:ui`        | UI 元件與 icon 元件                             | `src-v2/components/`、`src-v2/icons/` |
| `registry:lib`       | 工具函數與共用型別                              | `src-v2/lib/`                         |
| `registry:hook`      | React Hooks                                     | `src-v2/hooks/`                       |
| `registry:theme`     | CSS variables 主題（`vital-theme`）             | `registry/base.ts`                    |
| `registry:block`     | 複合區塊                                        | `src-v2/blocks/`                      |
| `registry:component` | block 組成檔案（block 的 files 陣列使用）       | —                                     |
| `registry:file`      | 靜態設定或資產檔（如 `vital-design.lint.json`） | 根目錄或 `src-v2/public/`             |
| `registry:base`      | 一鍵安裝的 meta 套件（`vital-design-base`）     | `registry/base.ts`（唯一，勿新增）    |

## 測試規範

### 測試檔案命名

`ComponentName.test.tsx`

### 測試結構

```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ComponentName } from './ComponentName';

it('renders correctly', () => {
  render(<ComponentName />);
  // assertions
});

it('handles user interaction', async () => {
  const user = userEvent.setup();
  // interaction tests
});
```

> `describe` 為可選：簡單元件直接用頂層 `it()` 即可；有多個 variant 或場景需要分組時（如 Button、Avatar），才用 `describe` 組織。

### 樣式測試

使用 className 斷言：

```typescript
expect(element).toHaveClass('bg-primary-500');
```
