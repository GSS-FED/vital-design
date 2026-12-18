# Vital Design 設計系統（CSS）

> 實驗性。Vital Design 是一份任何 runtime 都能輸出的 CSS contract，另附給 agent 讀的檔案。

> **實驗性**
>
> `@fed/vital-ui` 還沒發佈，API 也可能變動。React 專案請用
> [registry](/zh-tw/docs/registry)，那是目前正式支援的用法。

Vital Design（VD）是一份 contract：**`data-slot` + `data-*` → 樣式**。載入兩個 CSS 檔，任何帶這些屬性的元素看起來就是 Vital Design。CSS 不依賴 runtime，所以 markup 可以來自純 HTML、Base UI、Radix、自己寫的元件、agent，或 [`@ui-sdk`](/zh-tw/docs/experimental/ui-sdk)。

- **Tokens**（`tokens.css`）：顏色、圓角、陰影與字型，每個都有暗色值。
- **樣式**（`styles.css`）：contract 裡每個元件，依 `data-slot` 與 `data-*` 套用。
- **Contract**（`support.yaml`）：每個元件的 slot、允許的 `data-*` 值與規則。
- **設計規則**：畫面該長怎樣、怎麼運作，由 VD 設計師在 Figma 之外另外定義。`rules.lock.yaml` 記錄 contract 對齊的版本。Contract 管 markup 與樣式；規則管版型、選哪個元件、版面與文案。

## 和 registry 的差別

這個網站其他頁面介紹的是 registry：以 Base UI 為基礎的 React 元件，複製進你的專案。這一區是另一條實驗性的路線，做出同一套設計。

|         | Registry                               | Vital Design 設計系統                                                 |
| ------- | -------------------------------------- | ----------------------------------------------------------------- |
| 狀態      | 正式支援                                   | 實驗性，尚未發佈                                                          |
| Runtime | React 19 與 Base UI                     | 不限：任何會輸出這些屬性的東西                                                   |
| 安裝什麼    | 元件原始碼，用 shadcn CLI 複製進專案               | `tokens.css` 與 `styles.css`                                       |
| 變體      | Props：`variant="ghost"`                | 屬性：`data-variant="ghost"`                                         |
| 樣式      | 元件裡的 Tailwind CSS class                | 寫在 `data-slot` 與 `data-*` 上的純 CSS，位於 `@layer components`          |
| 客製      | 直接改複製進來的原始碼                            | 用 Tailwind utility 或自己的 CSS 覆蓋                                    |
| 涵蓋範圍    | 這個網站上所有元件與 block                       | [Contract 裡有什麼](#contract-裡有什麼)列出的元件                              |
| 給 agent | [`/llms.txt`](/llms.txt) 與每頁的 Markdown | [`/vital-ui/v0/llms.txt`](/vital-ui/v0/llms.txt)：contract，並連到設計規則 |

同一個 app 裡兩者擇一，不要混用：它們用同一組 `data-slot` 名稱，contract 的樣式表會改到 registry 元件的樣式。

## 載入 CSS

兩個檔案各載入一次，tokens 在前。`@fed/vital-ui` 還沒上 npm，可以直接從本站載入，不用安裝：

```html
<link rel="stylesheet" href="https://vittal.design/vital-ui/v0/tokens.css" />
<link rel="stylesheet" href="https://vittal.design/vital-ui/v0/styles.css" />
```

只需要某個元件時，改載入 `/vital-ui/v0/styles/<component>.css`。網址的 `v0` 是版本：不相容的變更會換到 `v1`，`v0` 的網址不會壞掉。使用 bundler 的專案也可以從 repo（`packages/vital-ui`）import：

```css
@import '@fed/vital-ui/tokens.css';
@import '@fed/vital-ui/styles.css';
```

樣式位於 `@layer components`，所以 Tailwind utility 和你自己沒有 layer 的 CSS 不需要 `!important` 就能覆蓋。暗色模式：在 `<html>` 加上 `class="dark"`。

## 寫 markup

每個部件給它的 `data-slot`，變體用 `support.yaml` 列出的 `data-*` 值。這張卡片完全不需要 JavaScript：

```html
<div data-slot="card">
  <div data-slot="card-header">
    <div data-slot="card-title">每週摘要</div>
  </div>
  <div data-slot="card-content">
    <span data-slot="tag" data-variant="tint" data-color="teal"
      >Beta</span
    >
    <span data-slot="badge">3</span>
  </div>
  <div data-slot="card-footer">
    <button type="button" data-slot="button" data-theme="default">
      取消
    </button>
    <button type="button" data-slot="button" data-theme="primary">
      儲存
    </button>
  </div>
</div>
```

互動元件還會讀狀態屬性，例如 `data-checked`、`data-disabled`、`data-open`，這些由 runtime 提供：[`@ui-sdk`](/zh-tw/docs/experimental/ui-sdk) 全部都會輸出；其他套件只要元素帶上同樣的 slot 與狀態屬性也能用。

## 交給 agent

給 agent 的是 [`llms.txt`](/vital-ui/v0/llms.txt)。它由 `support.yaml` 與 `rules.lock.yaml` 產生，這個網站會把它和 [`support.yaml`](/vital-ui/v0/support.yaml) 一起提供。

- `support.yaml` 是 contract：每個元件的 slot、`data-*` 值與規則，以及其他東西要用的 token。
- 設計規則留在 vittal-design-rules，每個版型或元件一份 Markdown。`llms.txt` 連到固定 commit 的檔案，agent 只讀任務需要的那幾份。規則正文不放在這個網站。

把這段加進專案的 `AGENTS.md` 或 agent 指示：

```text title="AGENTS.md"
Before building UI, read
https://vittal.design/vital-ui/v0/llms.txt.
Components it lists must follow their contract: the @ui-sdk
module, the data-* values and the rules. Build anything else
freely, styled only with the tokens under "Foundation tokens".
In the linked design rules, items marked 待定, 待確認 or 草案 are not
decided; leave a TODO for design.
```

我們只給 agent `llms.txt`，請它用 Svelte 做一個設定頁，藉此測試這份檔案；它做錯的地方會補回檔案裡。同樣的內容寫成 YAML 或 Markdown 差別不大，關鍵是檔案寫了什麼。

## 檢查頁面

`@fed/vital-ui/verify` 在瀏覽器裡拿 contract 檢查畫出來的 markup。`checkAttributes` 會列出每個 `support.yaml` 不允許、或標為 discouraged 的 VD `data-*` 值：

```ts
import supportYaml from '@fed/vital-ui/v0/support.yaml?raw';
import { checkAttributes } from '@fed/vital-ui/verify';
import { parse } from 'yaml';

const { components } = parse(supportYaml);
const { checked, issues } = checkAttributes(document, components);
```

`slotStyles` 與 `diffSlotStyles` 比對兩次渲染裡每個 contract 部件的 computed style；套件測試就是用它們確認每種 runtime 畫出的同一個畫面完全一致。

## 規則從哪裡來

- **Figma 優先，其次是 registry 元件。** 兩邊都沒定義的，設計規則會標成待定、待確認或草案。不要自己猜，留 TODO 給設計。
- **Contract 裡的元件必須照 contract 做。** 其他東西（例如統計卡片、頁面版面）可以自由做，但只能用 VD token：顏色、圓角、陰影、字型與 4px 間距級距。

## Contract 裡有什麼

| 元件               | 行為來源                          | Figma |
| ---------------- | ----------------------------- | ----- |
| Button           | `@ui-sdk/*/button`            | 已對齊   |
| Split Button     | `VD primitive (splitButton)`  | 已對齊   |
| Button Group     | 只有 markup                     | 無     |
| Field            | `@ui-sdk/*/field`             | 已對齊   |
| Input            | `@ui-sdk/*/input`             | 已對齊   |
| Number Input     | `@ui-sdk/*/number-input`      | 已對齊   |
| Textarea         | `@ui-sdk/*/textarea`          | 已對齊   |
| Select           | `@ui-sdk/*/select`            | 已對齊   |
| Checkbox         | `@ui-sdk/*/checkbox`          | 已對齊   |
| Radio            | `@ui-sdk/*/radio`             | 已對齊   |
| Switch           | `@ui-sdk/*/switch`            | 已對齊   |
| Tabs             | `@ui-sdk/*/tabs`              | 已對齊   |
| Dialog           | `@ui-sdk/*/dialog`            | 部分    |
| Alert Dialog     | `@ui-sdk/*/alert-dialog`      | 部分    |
| Sheet            | `@ui-sdk/*/drawer`            | 無     |
| Popover          | `@ui-sdk/*/popover`           | 已對齊   |
| Tooltip          | `@ui-sdk/*/tooltip`           | 已對齊   |
| Menu             | `@ui-sdk/*/menu`              | 部分    |
| Separator        | `@ui-sdk/*/separator`         | 無     |
| Badge            | 只有 markup                     | 已對齊   |
| Tag              | 只有 markup                     | 已對齊   |
| Chips            | `@ui-sdk/*/toggle`            | 已對齊   |
| Card             | 只有 markup                     | 無     |
| Table            | 只有 markup                     | 部分    |
| Data Table       | `VD primitive (dataTable)`    | 部分    |
| Alert            | 只有 markup                     | 無     |
| Avatar           | `@ui-sdk/*/avatar`            | 已對齊   |
| Pagination       | `@ui-sdk/*/pagination`        | 已對齊   |
| Table Pagination | 只有 markup                     | 已對齊   |
| Breadcrumb       | 只有 markup                     | 已對齊   |
| Input Group      | `@ui-sdk/*/input`             | 已對齊   |
| Search Bar       | `@ui-sdk/*/input`             | 已對齊   |
| Progress         | `@ui-sdk/*/progress`          | 已對齊   |
| Skeleton         | 只有 markup                     | 無     |
| Spinner          | 只有 markup                     | 部分    |
| Icon             | 只有 markup                     | 已對齊   |
| Slider           | `@ui-sdk/*/slider`            | 部分    |
| Toast            | `@ui-sdk/*/toast`             | 已對齊   |
| Segmented        | `@ui-sdk/*/segmented-control` | 已對齊   |
| Combobox         | `@ui-sdk/*/combobox`          | 部分    |
| Autocomplete     | `@ui-sdk/*/autocomplete`      | 部分    |
| Toolbar          | `@ui-sdk/*/toolbar`           | 已對齊   |
| Date Picker      | `@ui-sdk/*/date-picker`       | 部分    |
