# vd-doctor

> 檢查專案的設定是否符合 Vital Design registry 的預期。

## 概覽

`vd-doctor` 檢查元件以外的部分：專案設定、套件版本，以及 registry 裝進來的檔案。[設計 Lint](/zh-tw/docs/getting-started/design-lint) 檢查程式碼裡的 class；`vd-doctor` 找的是讓元件本身沒錯、卻畫錯的原因，例如 theme 缺了較新的 token，或 `cn` 把字級 utility 吃掉。

它是一支沒有依賴的 script（Node 18 以上）。`vital-design-base` 與 `vital-design-app` 兩個 preset 會把它裝成 `scripts/vd-doctor.mjs`。既有專案：

```bash
npx shadcn@latest add @vital-design/vd-doctor
```

## 使用方式

在 `components.json` 所在的目錄執行：

```bash
node scripts/vd-doctor.mjs
```

每一項結果都會說明哪裡不對、怎麼修。有 error 時以 1 結束，所以可以放進 CI。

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
| `registry-url` | `components.json` 沒有 `@vital-design` registry，或指向鏡像      |
| `theme-tokens` | theme 比元件舊（缺 `--app-canvas`、`--border-overlap`、字級 token） |
| `dependencies` | React 低於 19                                              |

### Warning

| 檢查                   | 找什麼                                                                                         |
| -------------------- | ------------------------------------------------------------------------------------------- |
| `dependencies`       | `react-day-picker` 不是 10、`@tanstack/react-table` 不是 8、`@fed/vital-design`、CSS-in-JS、其他 UI 庫 |
| `fonts`              | 沒有載入 Roboto 或 Noto Sans TC                                                                  |
| `design-lint`        | 沒有 extend `vital-design.lint.json` 的 `.oxlintrc.json`，或 CI 沒跑 lint                          |
| `cn-text-sizes`      | `cn` 不認得 `text-h1` … `text-caption-2`                                                       |
| `renamed-icons`      | 還是舊名稱的 icon 檔，例如 `CloseIcon`                                                                |
| `template-button`    | Vite 範本的 `button.tsx` 和 VD 的 `Button.tsx` 並存                                                |
| `legacy-workarounds` | 新版元件已經不需要的繞法，例如在 `DialogHeader` 裡放 `DialogClose`，或在 CSS 裡調 Toast 的 `z-index`                |
| `vd-files-drift`     | 已安裝的 VD 檔案和 registry 不同：版本較舊，或在專案裡改過                                                        |

### Info

| 檢查       | 找什麼                                              |
| -------- | ------------------------------------------------ |
| `skills` | `.agents/skills/` 裡沒有 Vital Design 的 agent skill |

還沒用 Vital Design 的專案只會得到一則提示，指向 `migrate-to-vital-design` skill。

`vd-files-drift` 只印一行，說有幾個檔案不同；`--verbose` 與 `--json` 會逐一列出每個檔案和它的 registry 項目，另外列出 `ui/`、`icons/` 裡 registry 沒有的檔案（VD 已移除，或是專案自己的）。它不看排版：用專案的 Prettier 設定重新排過（引號、分號、換行、Tailwind class 順序）不算差異，改了文字、class、運算子或 prop 順序才算。

`upgrade-vital-design` skill 從 `vd-files-drift` 的清單開始。刻意改過的檔案會一直在清單上；skill 會保留這些修改，重裝後再套回去。
