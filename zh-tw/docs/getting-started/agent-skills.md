# Presets、工具與 Agent Skills 分層

> Vittal Design 的四層架構：Preset、Lint／Doctor 工具、VD 元件操作 Skills 與設計規範 Skill 的分工與目錄結構。

## 四層架構總覽

Vittal Design 把「開專案起手式」、「工程檢查工具」、「元件庫操作 skill」和「產品設計規範 skill」切成四層，讓不同成熟度與不同技術棧的專案只裝自己需要的部分：

```text
Layer 1：開新專案起手式（Presets — 只在 init 新專案時用）
  ├── vital-design-base ：theme + utils + icons + fonts + lint + doctor + vital-design-skills
  └── vital-design-app  ：vital-design-base + starter-react（照設計規範排好的外框與範例頁）

Layer 2：專案工程工具（獨立 Registry Items — CI／工程師／Agent 共用）
  ├── @vital-design/vital-design-lint → 專案根目錄 vital-design.lint.{json,mjs}
  └── @vital-design/vd-doctor         → 專案 scripts/vd-doctor.mjs

Layer 3：VD 元件庫操作 Skills（本 repo → .agents/skills/）
  ├── use-vital-design        （隨 preset 預設安裝）：怎麼裝、怎麼組 VD v2 元件與 API
  ├── upgrade-vital-design    （隨 preset 預設安裝）：怎麼同步／升級已裝的 VD 檔案
  └── migrate-to-vital-design （按需安裝）：把舊 UI／Bootstrap／@fed/vital-design 搬到 VD v2

Layer 4：產品設計規範 Skill（vittal-design-rules repo → .agents/skills/，跨元件庫獨立安裝）
  └── vittal-design-rules     （npx skills add）：
        產品採用設計規範時介面應符合的準則、規則檢查包、產品例外設定與 Review 模式
```

## 為什麼 `vd-doctor` 與 `vital-design-lint` 不放進 Skill 裡？

`scripts/vd-doctor.mjs` 和 `vital-design.lint.{json,mjs}` 是給 **CI、`npm run lint`、`npm run doctor` 與人類工程師**直接執行的工程設定檔，而不是只給 AI Agent 讀的文件：

- 放在專案根目錄／`scripts/`，CI 與開發者不需相依 `.agents/`（不少專案會把 `.agents/` 加入 ESLint 或 Prettier 的忽略清單）。
- 獨立成 registry 項目後，升級 lint 規則與更新 agent skill 的生命週期各自獨立、互不覆蓋。
- `use-vital-design` 與 `upgrade-vital-design` 的角色是在流程中**呼叫** `npx oxlint` 與 `node scripts/vd-doctor.mjs`，而非內嵌這些腳本。

## 不同專案該裝什麼

| 專案類型                                   | 建議安裝                                                                                                                                           | 不需要裝                                       |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| **開新 Vital 內部系統**                      | `vital-design-app` preset ＋ `vittal-design-rules` skill                                                                                        | `migrate-to-vital-design`                  |
| **既有新版 VD 專案**                         | `@vital-design/vital-design-lint`、`vd-doctor`、`vital-design-skills` ＋ `vittal-design-rules` skill（有產品專屬風格時另建 `vittal-design-rules.json` 例外）    | 不用重跑 preset                                |
| **舊版 VD（`@fed/vital-design`）或非 VD 專案** | **只裝 `vittal-design-rules` skill**（直接執行 `node .agents/skills/vittal-design-rules/scripts/doctor-pack.mjs`，可依需求加 `vittal-design-rules.json` 例外） | 不需要裝 `vital-design` 的任何項目或 `vd-doctor.mjs` |

> `vital-design-base` preset 刻意不自動安裝 `vittal-design-rules`：元件庫本身是通用的，各產品可自主決定是否套用內部設計規範，並透過 `vittal-design-rules.json` 宣告產品例外，避免工具或 agent 盲目覆蓋產品既有風格。

## 既有專案沒有用 React 時怎麼做？

只要驗收畫面時，直接照[設計稿比對流程](https://git.gss.com.tw/FED/vital-design/-/blob/main/skills/migrate-to-vital-design/references/design-reference.md)操作。只裝 `vittal-design-rules` 的專案也適用。

純 HTML、Razor 或其他非 React 專案要套用 VD 樣式時，請看 [HTML 遷移指南](https://git.gss.com.tw/FED/vital-design/-/blob/main/skills/migrate-to-vital-design/references/plain-html.md)。[實驗性 CSS 路線](/zh-tw/docs/experimental/design-system)不需要 bundler、registry 或 `vd-doctor`。兩條路線共用 `data-slot` 名稱，請勿在已使用 registry 元件的頁面載入這套 CSS。

## 統一的 Skill 目錄結構

所有 skill 皆採相同的三段式結構（`SKILL.md` 入口、`references/` 參考文件、`scripts/` 可執行檢查腳本）：

```text
.agents/skills/
├── use-vital-design/
│   ├── SKILL.md
│   └── references/
│       └── composition-guide.md
├── upgrade-vital-design/
│   └── SKILL.md
├── migrate-to-vital-design/        # 按需安裝
│   ├── SKILL.md
│   └── references/
│       ├── design-reference.md
│       ├── from-bootstrap.md
│       └── plain-html.md
└── vittal-design-rules/            # 另由 vittal-design-rules 安裝
    ├── SKILL.md
    ├── references/                 # 設計師維護的純規格（core、content、tokens、components、patterns）
    └── scripts/                    # 前端維護的檢查包與 lint plugin（doctor-pack.mjs、oxlint-plugin.mjs…）
```

新版 VD 專案可一次串接兩層檢查：

```bash
node scripts/vd-doctor.mjs --pack .agents/skills/vittal-design-rules/scripts/doctor-pack.mjs
```

> 使用 `eslint .` 的專案，建議把 `.agents/` 加入 ESLint `ignores`，避免掃到 skill 內的 `scripts/*.mjs`。
