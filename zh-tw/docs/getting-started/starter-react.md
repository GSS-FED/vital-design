# React Starter

> 照 vittal-design-rules 版型做好的產品起手專案：外框、列表、詳細、表單、設定與錯誤頁。

## 開新專案

```bash
npx shadcn@latest init --template vite --name my-app \
  --preset https://vittal.design/r/vital-design-app.json
cd my-app/src/components/ui
if ls | grep -qx Button.tsx; then rm button.tsx
else mv button.tsx button.tmp.tsx && mv button.tmp.tsx Button.tsx; fi
cd -
```

`vital-design-app` preset 就是 `vital-design-base`（裝好 theme、字型與設計 Lint，見[安裝](/zh-tw/docs/getting-started/installation)）加上 `@vital-design/starter-react`（放進範例 app，取代模板的 `src/App.tsx` 與 `src/main.tsx`）。Vite 模板一定會放自己的 `button.tsx`，它和 Vittal Design 的 `Button.tsx` 只差大小寫，`tsc` 會報錯。Linux 上這是兩個檔，`init` 後面那幾行會刪掉模板的那個；macOS 和 Windows 的檔案系統不分大小寫，兩個是同一個檔，內容已經是 Vittal Design 的、名字卻還是 `button.tsx`，那幾行會分兩步改名。這時不要直接 `rm button.tsx`，那會刪掉 Vittal Design 的 Button。

接著 `cd my-app && npm run dev`，打開 `#/repairs`。

## 內容

範例資料是「設備報修」，換成自己的頁面與資料就能用。這些檔案是專案自己的程式碼，可以直接改；`src/components/ui/`、`src/components/icons/`、`src/blocks/` 是 Vittal Design 原始碼，要更新就重裝。

| 位置                                                                               | 是什麼                                                  |
| -------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `src/components/layout/AppShell.tsx`                                             | 外框：雲朵側欄、灰底內容區、手機頂列                                   |
| `src/components/layout/AppSidebar.tsx`                                           | 側欄，從 `sidebar-cloud-02` 複製改寫；選單、logo、帳號在檔案上方的 `data` |
| `src/components/layout/MobileTopBar.tsx`, `src/components/layout/mobileShell.ts` | 手機頂列（< 768）                                          |
| `src/components/PageHeader.tsx`                                                  | 頁首：標題、視角 Tabs、右側按鈕、詳細頁「‹ 列表名稱」                       |
| `src/components/StatusTag.tsx`                                                   | 狀態標籤，顏色來自資料                                          |
| `src/components/EmptyState.tsx`                                                  | 空狀態                                                  |
| `src/components/FilterSelect.tsx`                                                | 篩選列的「文字＋▾」Select                                     |
| `src/components/MoreMenu.tsx`                                                    | 「⋯ 更多」按鈕與選單                                          |
| `src/components/ConfirmAlert.tsx`                                                | 二次確認（`AlertDialog`）                                  |
| `src/components/UnsavedDialog.tsx`、`src/lib/useUnsavedGuard.ts`                  | 有未儲存的變更時離開前確認                                        |
| `src/components/Stepper.tsx`                                                     | 步驟條                                                  |
| `src/components/DisabledTooltip.tsx`                                             | disabled 按鈕加 Tooltip 說明原因                            |
| `src/components/data-grid/`                                                      | 列表頁表格 `ListDataTable` 與底部選取列 `BulkSelectionBar`      |
| `src/pages/`                                                                     | 範例頁：列表、詳細、新增、設定（主從式）、錯誤頁                             |
| `src/lib/router.ts`                                                              | 簡易 hash 路由；要用 react-router 可以換掉                      |
| `src/data/repairs.ts`                                                            | 範例資料                                                 |

`src/components/` 裡的產品端元件是 Vittal Design 還沒有的元件。之後會逐一做成正式元件，屆時改用 registry 的版本。

## 版型規則

畫面怎麼排、按鈕放哪裡、文案怎麼寫，以 [vittal-design-rules](https://git.gss.com.tw/FED/vittal-design-rules) 為準。範例頁照它的 `patterns/` 做。這個 repo 在內部 GitLab，外部看不到時以範例頁為參考。
