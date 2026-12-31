# 字體

> Vittal Design 使用的字型家族、字級、字重與文字樣式。

## 字型家族

Vittal Design 透過 `--font-sans` 提供一組無襯線字型，並註冊成 Tailwind 的 `font-sans` token。

```css
--font-sans: 'Roboto Variable', 'Noto Sans TC Variable', Roboto,
  'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif;
```

這組字型的順序是：

1. **Roboto Variable** — 拉丁字母與介面文字，來自 `@fontsource-variable/roboto`
2. **Noto Sans TC Variable** — 繁體中文，來自 `@fontsource-variable/noto-sans-tc`
3. **Roboto** / **Noto Sans TC** — 專案改載入非 variable 版本時的同一套字型
4. **PingFang TC** / **Microsoft JhengHei** — 沒有載入字型時的系統後備字型

`vital-design-base` preset 會安裝並 import 這兩個 fontsource 套件。既有專案可以裝 registry 的字型項目，或自己安裝套件、在全域 CSS import：

```bash
npx shadcn@latest add @vital-design/font-roboto @vital-design/font-noto-sans-tc
```

Next.js 的 `next/font` 產生的字型名稱對不上這組堆疊，做法見 [Tailwind 設定 › 字型](/zh-tw/docs/getting-started/tailwind-setup#字型)。

```html
<p class="font-sans">Vittal Design 元件庫</p>
```

Vittal Design 元件庫 — Roboto, 你好, 1234567890

## 字級

theme 把 Figma 的字級做成 Tailwind 的 font-size token。每個 utility 同時設定字級和對應的行高；字重另外用 `font-*` 指定，照下表。

| Utility          | Figma 樣式  | 大小 / 行高（px） | 字重                            | 用途                |
| ---------------- | --------- | ----------- | ----------------------------- | ----------------- |
| `text-h1`        | H1        | 24 / 32     | `font-bold`                   | 頁面標題              |
| `text-h2`        | H2        | 20 / 32     | `font-medium`                 | 區塊標題              |
| `text-h3`        | H3        | 16 / 24     | `font-medium` 或 `font-normal` | 卡片標題、小節標題         |
| `text-body`      | Body      | 14 / 20     | `font-medium` 或 `font-normal` | 內文、表格、表單值         |
| `text-caption-1` | Caption 1 | 13 / 20     | `font-normal`                 | 次要說明              |
| `text-caption-2` | Caption 2 | 12 / 16     | `font-normal`                 | 標籤、metadata、badge |

text-h1 客戶列表

text-h2 基本資料

text-h3 聯絡人

text-body 最近 30 天的訂單。

text-caption-1 5 分鐘前更新

text-caption-2 編號 20261130

```html
<h1 class="text-h1 font-bold">客戶列表</h1>
<p class="text-body text-grayscale-opacity-800">…</p>
```

- 頁面上自己寫的文字用這些 utility。Tailwind 預設的字級只對上其中四階：`text-xl` 的行高是 28px 不是 32px，也沒有 13px。元件內部用的 `text-sm` 等不用改。
- 不在字級表上的大小，換成相近的一階，不另外新增字級：11px 換成 `text-caption-2`；18px 換成 `text-h3` 或 `text-h2`，22px 換成 `text-h2` 或 `text-h1`，看它在畫面上的層級。
- `utils` registry item 的 `cn()` 認得這六個名稱，所以 `cn('text-body', 'text-grayscale-opacity-700')` 兩個 class 都會保留。如果你用自己的 `cn`，要把它們加進 `font-size` class group，不然會被當成顏色、少掉一個。

## 字重

介面文字用 Regular 和 Medium。Bold 只用在頁面標題（`text-h1`）。設計稿沒有 SemiBold。

font-normal Regular — 內文、說明文字

font-medium Medium — 區塊標題、強調文字

font-bold Bold — 只用在頁面標題

```html
<p class="font-normal">內文</p>
<p class="font-medium">區塊標題、強調文字</p>
<h1 class="text-h1 font-bold">頁面標題</h1>
```

## 文字顏色

Vittal Design 的灰階用漸進透明度，同一組文字 token 在淺色與帶色背景上都讀得一致。依用途使用語意 `--text-*` token；需要精確控制對比時，直接選灰階。

| 用途      | 語意                            | 灰階                           |
| ------- | ----------------------------- | ---------------------------- |
| 主要內容    | `text-(--foreground)`         | `text-grayscale-opacity-900` |
| 內文      | —                             | `text-grayscale-opacity-800` |
| 次要文字    | `text-(--muted-foreground)`   | `text-grayscale-opacity-700` |
| 淡文字     | `text-(--text-tertiary)`      | `text-grayscale-opacity-600` |
| 佔位文字    | `text-(--text-disabled)`      | `text-grayscale-opacity-400` |
| 強調背景上的字 | `text-(--primary-foreground)` | —                            |

主要內容 — grayscale-opacity-900

內文 — grayscale-opacity-800

次要文字 — grayscale-opacity-700

淡文字 — grayscale-opacity-600

佔位文字 — grayscale-opacity-400

## 行內元素

### 程式碼

在 CSS 裡使用 var(--primary-500)，或在標記裡使用對應的 Tailwind utility。

### 連結

開始新專案前，先看 [Tailwind 設定說明](/zh-tw/docs/getting-started/tailwind-setup)。
