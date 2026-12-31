# vd-doctor

> 檢查專案的設定是否符合 Vittal Design registry 的預期。

## 概覽

`vd-doctor` 檢查元件以外的部分：專案設定、套件版本，以及 registry 裝進來的檔案。[設計 Lint](/zh-tw/docs/getting-started/design-lint) 檢查程式碼裡的 class；`vd-doctor` 找的是讓元件本身沒錯、卻畫錯的原因，例如 theme 缺了較新的 token，或 `cn` 把字級 utility 吃掉。

安裝後，`vd-doctor` 可在 Node.js 18 以上獨立執行，無需其他相依套件。透過 shadcn CLI 安裝時，請使用 CLI 支援的 Node.js 版本。

`vital-design-base` 與 `vital-design-app` 兩個 preset 會把它裝成 `scripts/vd-doctor.mjs`。既有專案：

```bash
npx shadcn@latest add @vital-design/vd-doctor
```

## 使用方式

在 `components.json` 所在的目錄執行：

```bash
node scripts/vd-doctor.mjs
```

每一項結果都會說明哪裡不對、怎麼修。有 error 時以 1 結束，所以可以放進 CI。

如果目前的 Node.js 版本不符合 Vite 範本的需求 `^20.19.0 || >=22.12.0`，且專案直接使用要求此版本範圍的 Vite 或 `@vitejs/plugin-react`，`vd-doctor` 會回報錯誤並以狀態碼 1 結束。其他情況只會發出版本警告，不會因此讓 CI 失敗。

| 選項             | 作用                                                       |
| -------------- | -------------------------------------------------------- |
| `--json`       | 以 JSON 輸出結果，給 script 與 coding agent 讀                    |
| `--verbose`    | 逐一列出和 registry 不同的 VD 檔案，以及 VD 資料夾裡 registry 沒有的檔案       |
| `--offline`    | 略過需要下載 registry 來比對檔案的檢查                                 |
| `--pack <檔案>`  | 掛載外部檢查包（例：`vittal-design-rules/scripts/doctor-pack.mjs`） |
| `--url <頁面網址>` | 提供給檢查包做瀏覽器畫面與版面幾何檢查                                      |

## 檢查項目

### Error

| 檢查             | 找什麼                                                      |
| -------------- | -------------------------------------------------------- |
| `node-version` | 目前的 Node.js 版本不符合專案的 Vite 工具鏈需求                          |
| `registry-url` | `components.json` 沒有 `@vital-design` registry，或指向鏡像      |
| `theme-tokens` | theme 比元件舊（缺 `--app-canvas`、`--border-overlap`、字級 token） |
| `dependencies` | React 低於 19                                              |

### Warning

| 檢查                   | 找什麼                                                                                         |
| -------------------- | ------------------------------------------------------------------------------------------- |
| `node-version`       | Node.js 版本超出 Vite 範本的範圍，但無法確認專案有相同限制                                                        |
| `dependencies`       | `react-day-picker` 不是 10、`@tanstack/react-table` 不是 8、`@fed/vital-design`、CSS-in-JS、其他 UI 庫 |
| `fonts`              | 沒有載入 Roboto 或 Noto Sans TC                                                                  |
| `design-lint`        | 沒有 extend `vital-design.lint.json` 的 `.oxlintrc.json`，或 CI 沒跑 lint                          |
| `cn-text-sizes`      | `cn` 不認得 `text-h1` … `text-caption-2`                                                       |
| `renamed-icons`      | 使用舊名稱的 icon 檔。若掃描時找不到直接引用，刪除前請手動確認。                                                         |
| `template-button`    | Vite 範本的 `button.tsx` 和 VD 的 `Button.tsx` 並存                                                |
| `legacy-workarounds` | 新版元件已經不需要的繞法，例如在 `DialogHeader` 裡放 `DialogClose`，或在 CSS 裡調 Toast 的 `z-index`                |
| `vd-files-drift`     | 已安裝的 VD 檔案和 registry 不同：版本較舊，或在專案裡改過                                                        |

### Info

| 檢查       | 找什麼                                               |
| -------- | ------------------------------------------------- |
| `skills` | `.agents/skills/` 裡沒有 Vittal Design 的 agent skill |

專案還沒使用 Vittal Design 時，`vd-doctor` 仍會檢查 Node.js 版本，並提示你使用 `migrate-to-vital-design` skill。

`vd-files-drift` 只印一行，說有幾個檔案不同；`--verbose` 與 `--json` 會逐一列出每個檔案和它的 registry 項目，另外列出 `ui/`、`icons/` 裡 registry 沒有的檔案（VD 已移除，或是專案自己的）。它會忽略引號樣式、分號、換行、尾逗號等排版差異，也會忽略 `className="flex p-2"`、`cn("flex p-2")` 這類 class 清單的順序。改動運算子、函式呼叫方式、class、prop 順序或一般字串的詞序都會列為差異。

`upgrade-vital-design` skill 從 `vd-files-drift` 的清單開始。刻意改過的檔案會一直在清單上；skill 會保留這些修改，重裝後再套回去。
