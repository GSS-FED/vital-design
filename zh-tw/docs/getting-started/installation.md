# 安裝

> 在 React 專案裡安裝 Vittal Design。

- [開新專案](#開新專案)
- [加進既有專案](#加進既有專案)

## 事前準備

- 使用 Vite 範本建立新專案時，需要 Node.js `^20.19.0 || >=22.12.0`。既有專案請確認建置工具與 shadcn CLI 的 Node.js 版本需求。
- React 19
- Tailwind CSS 4

## 開新專案

執行以下指令，建立已設定好 Vittal Design 的 Vite + React 專案。

```bash
npx shadcn@latest init --template vite --name my-app \
  --preset https://vittal.design/r/vital-design-base.json
```

preset 會加上主題、`cn`、圖示，以及 Roboto 與 Noto Sans TC 的可變字型。它也會在 `components.json` 宣告 `@vital-design` registry。

[設計 Lint](/zh-tw/docs/getting-started/design-lint)設定（`vital-design.lint.json` 與 `.oxlintrc.json`）已包含在 preset 裡，可以直接執行 `npx oxlint`。preset 也會將 `use-vital-design` 和 `upgrade-vital-design` 裝到 `.agents/skills/`，並加入 [`vd-doctor`](/zh-tw/docs/getting-started/vd-doctor) 供你檢查設定。

以下指令僅適用於使用 `vital-design-base` 建立的新專案。若使用 `vital-design-app`，請依照 [React Starter](/zh-tw/docs/getting-started/starter-react) 的說明操作。

shadcn 範本會建立 `src/components/ui/button.tsx`，並在範例 `App.tsx` 中引用它。刪除範本的 button、安裝 `@vital-design/button`，再把範例 import 改成和 Vittal Design 的 `Button.tsx` 相同大小寫。初始化完成後執行：

```bash
cd my-app &&
  rm src/components/ui/button.tsx &&
  npx shadcn@latest add @vital-design/button &&
  sed -i.bak 's|@/components/ui/button|@/components/ui/Button|' src/App.tsx &&
  rm src/App.tsx.bak
```

兩個 Button 檔名只有大小寫不同，可能導致 TypeScript 編譯錯誤，或在不區分大小寫的檔案系統上覆寫檔案。

把 `npx oxlint` 加進 `lint` script 與 CI，見[設計 Lint](/zh-tw/docs/getting-started/design-lint)。

## 加進既有專案

如果專案還沒有 `components.json`，在專案根目錄執行一次以下指令。

```bash
npx shadcn@latest init
```

依照提示填入符合專案結構的路徑（CSS 檔、元件別名等）。各框架的設定見 [shadcn 文件](https://ui.shadcn.com/docs/installation)。

接著在 `components.json` 宣告 Vittal Design registry，CLI 才能解析 `@vital-design/` 依賴：

```json title="components.json"
{
  "registries": {
    "@vital-design": "https://vittal.design/r/{name}.json"
  }
}
```

> **建議安裝方式：** 建立新專案或新增元件時，請使用 Vittal Design registry。這是目前發布 `src-v2/` 元件的主要管道。

## 用 shadcn CLI 安裝（建議）

用 shadcn CLI 把個別元件複製進專案。檔案在你的程式碼裡，之後可以自己改。

```bash
npx shadcn@latest add @vital-design/<component-name>
```

例如安裝 Button：

```bash
npx shadcn@latest add @vital-design/button
```

> 建議使用 `@vital-design/<name>`。它會一併解析 registry 項目宣告的 `@vital-design/*` 依賴。新元件可能只透過 registry 提供。

可用元件的完整清單見 [Registry](/zh-tw/docs/registry)。

## 以 npm 套件安裝（既有專案相容）

若既有專案已使用 npm 版元件庫，可繼續透過以下指令安裝。

```bash
# pnpm
pnpm add @fed/vital-design

# npm
npm install @fed/vital-design

# yarn
yarn add @fed/vital-design
```

> **既有專案相容：** npm 套件仍支援現有使用者，但不是新元件的主要交付方式。需要最新元件時，請用上面的 registry。
>
> **套件內容：** npm 套件只包含舊版 `src/` 的內容。若需要 Tailwind 主題樣式表等 `src-v2/` 檔案，請透過 registry 安裝。
>
> **注意：** npm 套件發佈在私人 GitLab registry。`.npmrc` 需要能向 `https://git.gss.com.tw/api/v4/projects/5615/packages/npm/` 驗證。

## Peer dependencies

Vittal Design 需要這些 peer dependencies：

```bash
pnpm add react react-dom
```

如果走舊的 npm 套件流程，還要安裝 `styled-components`，因為發佈出去的 `src/` 仍然依賴它：

```bash
pnpm add styled-components
```

多數框架已預先安裝 `react` 和 `react-dom`。使用 Vittal Design 前，請確認專案已包含這兩個套件。
