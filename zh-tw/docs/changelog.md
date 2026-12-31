# 更新紀錄

> Vittal Design registry 裡，會影響安裝或用法的變更。

這一頁記錄 vittal.design 上、以 registry 發佈的設計系統：元件、區塊、icon 與 token。不記錄舊的 `@fed/vital-design` npm 套件。

那個套件從 `src/` 建置，仍供既有應用使用。新的工作透過 registry 發佈。若你仍從套件 import，請看 [從 v0 遷移到 v1](/zh-tw/docs/getting-started/migration-guide)。

紀錄依上線月份分組，新的在上面。只記會影響你怎麼安裝或使用 registry 的變更：新元件、破壞性用法、token，以及安裝步驟。只改文件的更新（例如新增範例）不列在這裡。

## 2026 年 12 月

### 'Editable：輸入法、編輯中更新值與事件處理器'

- **`Editable`：** 輸入法（中文、日文等）組字中按 Enter、Escape，不再送出或取消。
- **`Editable`：** 沒打字就離開欄位不再呼叫 `onCommit`；編輯中 `value` 改變時，還沒改過的欄位會跟著顯示新值。
- **`EditableDisplay` / `EditableInput` / `EditableTextarea`：** 傳 `onClick` 或 `onBlur` 不再蓋掉進入編輯與送出，兩邊都會執行。
- **`EditableDisplay` / `EditableInput` / `EditableTextarea`：** 先執行內部操作，再呼叫外部處理器，外部 `preventDefault()` 不會取消編輯或送出。
- 重新安裝 `@vital-design/editable` 即可取得。

### vd-doctor 修正已安裝檔案的漏報

將 `||` 改成 `|`、將 `f(a, b)` 改成 `f(a)(b)`，或對調標籤文字的詞序時，`vd-files-drift` 現在都會列出該檔案。升級前可用 `node scripts/vd-doctor.mjs --verbose` 檢視清單。

### vd-doctor 修正舊 icon 的引用計數

`vd-doctor` 現在能辨識雙引號、相對路徑、轉匯出和使用固定路徑的動態匯入。掃描時若找不到直接引用，工具會提醒你在刪除舊 icon 前手動確認。

### 'migrate-to-vital-design：純 HTML 與 Razor'

重新安裝 `@vital-design/migrate-to-vital-design` 即可取得非 React 專案的實驗性 CSS 遷移指南。也可以[直接閱讀指南](https://git.gss.com.tw/FED/vital-design/-/blob/main/skills/migrate-to-vital-design/references/plain-html.md)，不必安裝 registry 元件。

### 'migrate-to-vital-design：和設計稿比對'

- **`@vital-design/migrate-to-vital-design`：** 新增 `references/design-reference.md`，說明如何在相同的 viewport、資料、外框與互動狀態下，把畫面和設計截圖或操作範例比對。不安裝 VD 元件也能照做。重新安裝這個 item 即可取得。

### vd-doctor 檢查 Node.js 版本

如果目前的 Node.js 版本不符合 Vite 範本的需求 `^20.19.0 || >=22.12.0`，且專案直接使用要求此版本範圍的 Vite 或 `@vitejs/plugin-react`，`vd-doctor` 會回報錯誤並以狀態碼 1 結束。其他情況只會發出版本警告，不會因此讓 CI 失敗。

### Cloud 05 頁首按鈕與導覽列使用相同的懸停色

在亮色與暗色模式下，Cloud 05（`@vital-design/sidebar-cloud-05`）的搜尋與通知按鈕懸停時，會套用側邊導覽列的配色：背景採用 `grayscale-opacity-200`，圖示採用實心 `grayscale-700`。從 registry 更新 Cloud 05 區塊即可取得修正。

### TimePicker 支援鍵盤選值

按 Tab 可在時、分、秒之間切換。按 ↑ 或 ↓ 會依各欄設定的間隔選取上一個或下一個值。按 Home 或 End 可選取第一個或最後一個值。

### 表單控制項補上無障礙名稱

`AutocompleteTrigger` 與 `AutocompleteClear` 只在使用預設圖示時補上英文無障礙名稱。`TimePicker` 各欄也有英文預設名稱。Select 範例補上可見標籤，Slider 範例為沒有可見標籤的滑塊補上無障礙名稱。`SelectFieldLabel`、`SliderLabel` 和外層 Base UI field label 會保留原生關聯，不補泛用備援名稱。無法使用可見標籤時，請明確傳入 ARIA props。`TimePicker` 新增可選的 `labels`；slider 範圍名稱與值文字可繼續用 `getAriaLabel`、`getAriaValueText` 自訂。

### 修正 Cloud sidebar 選單 hover 背景

`SidebarMenuButton` 會在選單展開時套用開啟樣式。同一顆按鈕即使也能開啟選單，只顯示 tooltip 時仍會保留懸停底色。Cloud sidebar blocks 01–06 的 hover 與選單開啟背景維持半透明灰階，既有的目前頁面與使用者選單 primary 狀態不變。

### 雲朵側欄共用同一套外框；選單按鈕新增 appearance="cloud"

`SidebarMenuButton` 與 `SidebarMenuSubButton` 新增 `appearance="cloud"`，就是以前每個雲朵側欄 block 各自抄一長串 `className` 的那組選單外觀。兩者都會寫出 `data-appearance`。

`sidebar-cloud-01`～`-06` 現在也會安裝 `src/blocks/sidebar-cloud/cloud-sidebar.tsx`，放它們共用的部分：霧面外框、header 與 footer 外殼、收合分頁，以及帶邊緣標示的選單項目。各自的 `app-sidebar.tsx` 只留品牌、導覽與範例資料。畫出來的側欄沒有改變。重新安裝 `sidebar` 與雲朵側欄 block 即可取得；舊的 `app-sidebar.tsx` 照常可用。

### SidebarTrigger 新增 appearance="floating"

`SidebarTrigger` 新增 `appearance` prop。`appearance="floating"` 是從側邊欄邊緣突出的深色分頁，六個 cloud sidebar block（`sidebar-cloud-01` 到 `sidebar-cloud-06`）原本各自用 `className` 覆寫做出來。現在 block 改用這個 prop，外觀和之前一樣。

預設是 `appearance="default"`，既有的觸發器不會變。值也會寫到 `data-appearance`。重新安裝 `sidebar` 取得新 prop；重新安裝 cloud sidebar block 會拿到精簡過的 block 程式碼。

### SidebarIcon 左側的三條線回來了

`SidebarIcon`（`@vital-design/icon-sidebar`）從 2026-11-20 換圖後，左側的三條短線一直看不到：這三條線原本是疊在實心區塊上的白色線，單色 icon 的 build 把它們改成跟實心區塊同色，就被蓋住了。現在三條線改成從實心區塊挖空，不管 `text-*` 是什麼顏色都看得到，跟設計稿與 2026-11-20 之前的圖一致。

icon 的形狀與大小不變，`strokeWidth` 仍可調整外框粗細。請重新安裝 `icon-sidebar` 取得修正。

### 設計 Lint 檢查寫死的顏色與預設字級

#### 設計 Lint

- 請重新安裝 `@vital-design/vital-design-lint`。政策現在也會抓 `bg-white`、`text-black`，用任意值寫的顏色與漸層（`text-[#232332]`），以及 Tailwind 預設字級（`text-sm`）。這些目前是 warning，CI 不會失敗；每則都會說該改用哪個 token。之後的版本會改成 error，請在那之前修掉。
- 安裝會在 `vital-design.lint.json` 旁邊加上 `vital-design.lint.mjs`。兩個檔都要留著，政策從它載入新的規則。
- 從 vittal-design-rules 複製了 `check-ui.mjs` 的專案可以刪掉它：lint 現在檢查同樣的 class。寫在 `style` 和一般 JS 值裡的顏色不再檢查。

### vd-doctor 檢查專案設定

#### Registry

- 新項目 `@vital-design/vd-doctor` 會裝進 `scripts/vd-doctor.mjs`。執行 `node scripts/vd-doctor.mjs` 可以檢查 registry 網址、theme token、字型、設計 Lint 與 CI、套件版本、改名的 icon、新版元件已經不需要的繞法，以及和 registry 不同的已安裝檔案。不需要任何依賴，有 error 時以 1 結束。見 [vd-doctor](/zh-tw/docs/getting-started/vd-doctor)。
- `vital-design-base` 與 `vital-design-app` 兩個 preset 現在會一起安裝它。

### 棄用 SquareArrowOutUpRightIcon

`SquareArrowOutUpRightIcon` 已棄用，請改用設計清單上的 `ArrowUpRightFromSquareIcon`（`@vital-design/icon-arrow-up-right-from-square`）。舊名稱與舊 registry item 仍可使用但已棄用，`SquareArrowOutUpRightIcon` 只是轉出 `ArrowUpRightFromSquareIcon`。請改用新名稱。繼續使用舊名稱的話，現在會顯示設計的正式圖，外觀與原本的暫用圖有細微差異。需要粗體時請用 `ArrowUpRightFromSquareSolidIcon`。

### Data Table 不再蓋住頁面上的固定標題列與選單

#### Blocks

- **Data Table：** 表格的捲動容器現在自己建立堆疊層級（`isolate`）。之前表格內的 sticky 欄位標題、群組列、新增列和欄寬拖曳把手（`z-10`～`z-30`）會直接和表格外的元素比較層級，因此可能蓋在頁面上的固定標題列或展開的選單上，例如文件站在 1280px 以下的「本頁目錄」選單。表格內的 sticky 行為不變。重新對 Data Table block 執行 `shadcn add` 即可更新，不需要其他調整。

### SidebarMenuButton 的 variant 不再接受 null

#### 元件

- **SidebarMenuButton：** `variant` 與 `size` 跟其他元件一樣是可選字串（`default`、`outline`、`sm`、`lg`），不再接受 `null`。要改樣式就傳對應的值，或省略。

### 有呼叫 hook 的檔案是 Client Component

#### 元件

- 請重新安裝 `Button`、`Breadcrumb`、`Item`、`ButtonGroup`、`PasswordInput`、`SearchBar`、`Sheet`、`Slider`、`Toast`、data table block、`useIsMobile` 與 `useDebounceValue`。有呼叫 hook 的檔案現在以 `'use client'` 開頭，Next.js 的 server component 可以 import。在這之前，這種 import 會讓 build 失敗。

### 由 prop 算出的 data 屬性維持解析後的值

#### 元件

- 對應某個 prop 的 `data-*`（`data-variant`、`data-size`、`data-orientation`、`data-side`，以及 Tabs、Field、Toolbar、Input、Sheet、Toast、Calendar 和其他會寫出這種屬性的 part）現在維持該 prop 解析後的值。同時傳入同名屬性不會再蓋掉它。要改值請設定 `variant` 或 `size`。傳入的 `data-slot` 仍然有效，trigger 可以把自己的 slot 標在按鈕上。

### 給 agent 用的 Vittal Design skills

#### 安裝

- **`@vital-design/vital-design-skills`：** 兩個 agent skill，裝到專案的 `.agents/skills/`：`use-vital-design`（開新專案、安裝與組合元件）、`upgrade-vital-design`（把已安裝的 VD 升到 registry 目前版本）。`vital-design-base` 與 `vital-design-app` preset 會一起裝；既有專案可以單獨 `shadcn add`。
- **`@vital-design/migrate-to-vital-design`：** 把既有 app（Bootstrap、其他 UI 套件、舊的 `@fed/vital-design`、自己寫的元件）分 L1／L2／L3 小步改成 VD 的 skill。新專案用不到，所以 preset 不裝；`use-vital-design` 看到這類專案時會先問要不要裝。版型、按鈕層級、文案等設計規則不在這裡，由 vittal-design-rules 的 skill 負責。

### React Starter

#### 起手專案

- **React Starter（`@vital-design/starter-react`）：** 照 vittal-design-rules 版型做好的起手專案，原本在 vittal-design-rules 的 `starter/`。含外框、列表、詳細、新增、設定、錯誤頁，以及 PageHeader、StatusTag、EmptyState 等產品端元件。用新的 `vital-design-app` preset（`vital-design-base` 加上 starter）一個指令開新專案；Vittal Design 元件從 registry 裝，不再另存一份副本。見 [React Starter](/zh-tw/docs/getting-started/starter-react)。

### 用 vital-design-base 一個指令開新專案

#### 安裝

- **開新專案：** `vital-design-base` 可以當 `shadcn init` 的 preset，一個指令建好 Vite 專案並裝好 Vittal Design：`npx shadcn@latest init --template vite --name my-app --preset https://vittal.design/r/vital-design-base.json`。`components.json` 會自動宣告 `@vital-design` registry，不用再手寫。見[安裝](/zh-tw/docs/getting-started/installation)。
- **`vital-design-base` 多裝的東西：** 設計 Lint 的 `vital-design.lint.json`（加上 `@shadcn/lint`、`oxlint`）與啟用它的 `.oxlintrc.json`；Roboto 與 Noto Sans TC 的 variable 字型（新的 `@vital-design/font-roboto`、`@vital-design/font-noto-sans-tc`，也可以單獨裝）；`@base-ui/react`、`class-variance-authority`，全域 CSS 也會加上 `@import "tw-animate-css"`。不會裝 shadcn 預設的 theme、lucide 與 `shadcn/tailwind.css`。

#### Token

- **`--font-sans`：** 開頭加上 `'Roboto Variable'`、`'Noto Sans TC Variable'`，原本的 `Roboto`、`'Noto Sans TC'` 留著當備援。已經載入一般 Roboto 的專案畫面不變；重裝 `@vital-design/vital-theme` 就會拿到新的字型清單。

### Dialog 關閉鈕標籤與必填的 Select 標籤

#### 元件

- **Dialog：** `DialogPopup` 新增 `closeLabel`，設定 ✕ 的無障礙名稱，例如 `closeLabel="關閉"`。預設是 `"Close"`，和 `SheetContent` 一樣。
- **Select：** `SelectFieldLabel` 可以傳 `required`，顯示和 `FieldLabel` 一樣的必填紅點。在 `horizontal` 或寬版 `responsive` 的 `Field` 裡，也和 `FieldLabel` 一樣佔 100px 的標籤欄。必填或水平排列的 Select 不用再改用 `FieldLabel htmlFor`（點它會打開清單）。

### DialogContent、AlertDialogContent，設計 props 寫成 data 屬性

都是新增，原本的用法不變。重新安裝元件就會拿到。

#### 元件

- **Dialog：** 新增 `DialogContent`，一個部分就畫出 portal、backdrop、viewport 與 popup，和 shadcn 的 `DialogContent` 一樣。它接受和 `DialogPopup` 相同的 props（`size`、`showCloseButton`…），popup 帶 `data-slot="dialog-content"`。`DialogPopup` 與分開的部分照常可用；其中一個部分需要自己的 props 時（例如 `DialogPortal` 的 `container`）就用它們。
- **AlertDialog：** 新增 `AlertDialogContent`，同樣的簡寫，帶 `data-slot="alert-dialog-content"`。`AlertDialogPopup` 照常可用。
- **設計 props 出現在 DOM 上：** 這些部分現在會把設計 props 寫成 `data-*` 屬性，CSS 與測試可以直接選取：

  - `Button` 與 `LinkButton`：`data-theme`，和原有的 `data-variant`、`data-size` 並列。傳入的 `data-slot` 會保留，trigger 仍可用自己的 slot 標記按鈕。
  - `DialogPopup` 與 `DialogContent`：`data-size`。
  - `Tag`：`data-variant`（來自 `colorVariant`）、`data-color`，選取時有 `data-selected`。
  - `Chip`：選取時有 `data-selected`；`data-state` 保留。
  - `Breadcrumb` 與 `BreadcrumbList`：`data-size`。`size` 只設在其中一邊。`Breadcrumb` 的 `size` 是 nav 的 `data-size`，list 的字級跟著 nav。list 是直接子元素，或只包在 fragment 裡時，也可以把 `size` 設在 `BreadcrumbList`，nav 會抄過來。list 被別的元件包住、nav 又沒有 `size` 時，nav 不寫 `data-size`，不會標成 `sm`。兩邊都設而且不一樣時，字級跟 nav。

  值是實際套用的值，預設值也會寫出（`data-theme="primary"`、`data-size="medium"`）。另外傳的 `data-theme` 或 `data-size` 不會蓋過這個結果。`data-selected` 只出現在已選取的項目上，用 `[data-selected]` 選取。

## 2026 年 11 月

### 修正雲朵側欄圖片、ButtonGroup 圓角與 Select 標籤；更多預設值改照設計稿

#### 修正

- **雲朵側欄：** `sidebar-cloud-01`～`-06` 原本裝到的霧面照片是壞檔。現在改成安裝 `src/lib/cloud-image.ts`（側欄 import 的 data URI），不用連網、也不用設定圖片 import 就能顯示。舊的 `src/public/images/cloud.jpg` 可以刪掉。
- **ButtonGroup：** 從第一個或最後一個按鈕打開選單或 popover 時，圓角不再消失。
- **AvatarGroup：** `lg` 與 `xl` 頭像改成照原本設計重疊 12px；選擇器寫錯，原本所有尺寸都只重疊 8px。
- **Select：** 新增 `SelectFieldLabel`，放在 `Select` 裡面，作為 trigger 的名稱；點它只會聚焦 trigger，不會打開選單。用它取代 `FieldLabel htmlFor`，後者點下去會直接打開選單。

#### 元件

- **Card：** 頁面上的卡片改用較淺的 `shadow-base`（原本 `shadow-emphasis`）。放在浮層裡的 Card 請加 `className="shadow-emphasis"`；Data Table 的欄位選單已經改好。
- **Sheet：** 陰影改成 `shadow-emphasis`，`shadow-top-level` 留給 Dialog。
- **Breadcrumb：** 文字改用透明灰：連結、分隔符與省略符號 `grayscale-opacity-500`，目前頁面 `grayscale-opacity-900`。
- **Chip：** 有圖示那側的 padding 改成 12px（原本 14px），文字不再換行。
- **Tag：** 預設灰色 tint 的文字改成 85%（`grayscale-opacity-800`，原本 70%）。
- **Button、SplitButton：** `lg` hover 時不再往上移，只改顏色。
- **浮層：** Select、DropdownMenu、Popover、Tooltip、Combobox、Autocomplete 打開 100ms ease-out，關閉改成 75ms ease-in。
- **DropdownMenu：** 選項上下 padding 改成 10px，每列 40px 高。新增 `<DropdownMenuItem variant="destructive">`，刪除等危險動作連同圖示顯示紅色。安裝 `dropdown-menu` 時會一併安裝 `class-variance-authority`。
- **Field：** 勾選框群組的選項間距改成 16px（原本 12px），和單選群組一致。只寫 `data-disabled` 或 `data-invalid`（沒有值）也會生效，`"false"` 仍視為關閉。`Label` 在停用的群組裡也照同樣規則。
- **Avatar：** 新增 `size="2xs"`（20px，縮寫 10px），用在輸入框裡與選人下拉選單。

### Chip 會報讀選取狀態

#### 元件

- **Chip：** 依 `selected` 設定 `aria-pressed`，螢幕閱讀器會報讀 chip 是否選取。其他 `<button>` props（例如 `aria-*`、`id`、`onClick`、`ref`）也會傳給按鈕，原本會被丟掉。一組 chip 請包在有 `role="group"` 與 `aria-label`（寫出篩選的名稱）的元素裡。

### Dialog、Toast、AlertDialog、Tooltip、Radio Group、Field 改照設計稿

這些預設值改成和設計稿一致，不用每次自己傳。每一項仍然可以覆寫。

#### 元件

- **Toast：** 改成出現在畫面上方置中（`position="top-center"`），原本是右下角；設計稿的操作結果回饋放在這裡。要維持其他位置就傳 `position`，頁首 60px 時可用 `className="top-[68px]"` 放到頁首下方。4 秒後關閉（原本 5 秒）；有 `actionProps` 的停留 6 秒；`error` 不自動關閉，要手動關。toast 或 `ToastProvider` 上設定的 `timeout` 仍然優先。
- **Toast 狀態圖示：** success、warning、error、info 的 toast 不傳 `data.icon` 也會顯示狀態圖示（`circle-check-solid`、`circle-exclamation-solid`、`circle-xmark-solid`、`circle-info-solid`）。`data.icon` 仍可替換；傳 `data.icon: null` 就不顯示圖示。安裝 `toast` 時會一併安裝這四個 icon。
- **Dialog（不相容）：** 改照設計稿，不再是藍色漸層標題列。
  - 標題列改成白底、深色 16/24 標題加底線；頁尾改成白色 60% 加模糊；遮罩改成 25% 灰加模糊。
  - `DialogPopup` 會自己在標題列右上角畫出 ✕，而且放在 DOM 最後面，所以打開對話框時焦點落在第一個欄位，不再是 ✕。**請把 `DialogHeader` 裡的 `<DialogClose />` 圖示拿掉**，不然會有兩個 ✕。只是為了指到第一個欄位而傳的 `initialFocus` 也可以拿掉。要隱藏 ✕ 時傳 `showCloseButton={false}`。
  - 尺寸：`medium` 改成 600px（原本 480px）、`large` 改成 800px（原本 640px），新增 `max` 1200px；`small` 維持 360px。對話框和視窗左、右、上保留 40px，下方保留 60px（原本 16px）。
  - 只放文字、沒有 `render` 的 `DialogClose` 改成深色字；原本是白字，放在頁尾會看不見。
- **AlertDialog：** 改在畫面頂端置中打開（原本在正中間），設計稿的確認對話框放在這裡；陰影改成和其他 modal 一樣的 `shadow-top-level`，遮罩也和 Dialog 一樣改成 25% 加模糊。頁面有固定頁首時，用 viewport 的 `className`（例如 `pt-17`）放到頁首下方。
- **Tooltip：** 和視窗邊緣保留 16px（`collisionPadding`，原本 5）。
- **Popover：** `PopoverArrow` 現在會畫出指向 trigger 的三角形；原本畫不出任何東西。放進 `PopoverContent`，並傳 `sideOffset={8}` 留出箭頭的空間。`PopoverContent` 預設仍然沒有箭頭。
- **Radio Group：** 選項間距 16px（原本 8）。停用且已選的選項改成和 Checkbox 一樣顯示 40% 的主色，原本會變成灰底白點。
- **Field：** `horizontal` 與寬版 `responsive` 排列時，放在控制項前面的 `FieldLabel` 寬 100px，同一個表單的標籤會對齊。這類標籤上的 `w-[100px]`、`min-w-[100px]` 可以拿掉。放在勾選框、單選或開關後面的標籤不受影響。

### theme 加入字級與 app-canvas

#### Token

- **字級：** `vital-theme` 加入 Figma 的六個文字樣式，做成 Tailwind 的 font-size，各自帶行高：`text-h1`（24/32）、`text-h2`（20/32）、`text-h3`（16/24）、`text-body`（14/20）、`text-caption-1`（13/20）、`text-caption-2`（12/16）。字重另外指定：`text-h1` 用 `font-bold`，其他用 `font-medium` 或 `font-normal`。見[字體](/zh-tw/docs/design-tokens/typography)。
- **`app-canvas`：** 新增顏色 `#F5F7FA`，用在卡片後面的灰色內容區（`bg-app-canvas`）。還沒有暗色值，在 `.dark` 底下仍是淺色。

#### Utils

- **`cn()`：** 把 `text-h1`～`text-caption-2` 當成字級。原本會被當成文字顏色，`cn('text-body', 'text-grayscale-opacity-700')` 會把 `text-body` 刪掉。

如果專案自己定義過這些 token，重新安裝 `vital-theme` 和 `utils` 之後，刪掉自己寫的 `--text-h1`～`--text-caption-2`、`--app-canvas`，以及 `utils.ts` 裡加給 `cn` 的 `font-size` 群組。數值相同，畫面不會變。

### 修正 Avatar 中文縮寫與 Toast 被 Sheet 蓋住

#### 元件

- **Avatar：** `name` 是中文、日文或韓文時，只顯示第一個字，例如「小明 王」顯示「小」。原本取每個詞的第一個字，「小明 王」會變成「小王」並在圓框裡換行。英文名字仍取兩個字母，例如 Wendy Lee 顯示 WL。`name` 只有空白時，改顯示預設圖示，不再是空的圓框。如果你之前用 `fallback` 繞過這個問題，可以拿掉。
- **Toast：** Toast 改疊在 Sheet、Dialog、Popover 等浮層上面（`z-10000`）。原本大家都是 `z-9999`，Sheet 開著的時候新增的 Toast 會被 Sheet 蓋住。如果你自己調高過 Toast 的層級（例如用 `[data-slot=toast-viewport]` 覆寫），可以拿掉。

### 修正 Data Table 與 Input 的安裝

#### 元件

- **Input：** 安裝時會一併安裝它 import 的 `class-variance-authority`。原本沒有這個套件的新專案，加入 `input`、`editable` 或 `table-pagination` 後會建置失敗。Split Button 也補列這個套件。
- **Resizable、Command：** 安裝時改為指定 `react-resizable-panels@^4.14.5` 與 `cmdk@^1.1.1`，不再安裝當下的最新版，之後的新大版就不會讓新專案的安裝壞掉。重新安裝會升級較舊的版本，例如 `react-resizable-panels` 3 升到 4。

#### Blocks

- **Data Table：** 安裝時改為指定 `@tanstack/react-table@^8.21.3`。原本沒有版本範圍，新專案會裝到這個 block 不支援的 9 版。如果專案目前使用 9 版，重新安裝 `data-table` 會改回 8 版，請先檢查自己的表格。

### Data Table 新增後立刻看到新列

搜尋中按新增，新列會被搜尋條件濾掉，看起來像按鈕沒有反應。現在按新增會清除搜尋，並展開新列所在的群組，新列會立刻出現並進入編輯。

```bash
npx shadcn@latest add @vital-design/data-table
```

如果你改過自己的副本，請把 `data-table.tsx`（`addRow`）和 `group-tree.ts`（`groupIdsOf`）的變更搬過去。

見 [Data Table](/zh-tw/docs/blocks/data-table)。

### Calendar 改用 react-day-picker 10

#### 元件

- **Calendar：** 安裝時改為指定 `react-day-picker@^10.0.2`，不再安裝當下的最新版；並修正在 10 版的型別錯誤（`'table' does not exist in type 'Partial<ClassNames>'`）。移除的 `table` class name 原本就沒有作用，所以月曆外觀不變。

  重新安裝 `calendar` 即可套用。如果專案目前使用 `react-day-picker` 9 版，重新安裝會升級到 10 版；10 版移除了 `fromYear`、`toYear` 等已棄用的 props。若你透過 `Calendar` 傳 react-day-picker 的 props，或在其他地方使用這個套件，請先看[升級指南](https://daypicker.dev/upgrading)。

  `calendar` 不再把 `date-fns` 加進專案，因為元件沒有 import 它。如果你自己的程式碼有用到 `date-fns`（例如日期選擇器範例），請自行安裝。

### Button 只顯示一個 focus ring，原生控制項支援暗色

重新安裝 theme 和按鈕：

```bash
npx shadcn@latest add @vital-design/vital-theme @vital-design/button @vital-design/split-button
```

- **Button、LinkButton：** 鍵盤聚焦時只顯示 Vittal Design 的 focus ring，不再同時出現瀏覽器的 outline。強制色彩模式（例如 Windows 高對比）不會畫陰影，所以仍顯示 outline。
- **SplitButton：** 外觀和之前一樣。請和 `button` 一起重新安裝；舊版搭配新的 Button 會看不到 focus。
- **Theme：** `.dark` 會設定 `color-scheme: dark`，原生的 checkbox、select、日期選擇器、捲軸和瀏覽器的 focus outline 都會使用暗色。

### Alert Dialog

#### 元件

- **Alert Dialog（新增）：** 用在使用者必須回應才能繼續的動作（例如刪除）的模態確認視窗。建立在 Base UI Alert Dialog 上，role 是 `alertdialog`，點擊外部不會關閉。組法和 `Dialog` 相同（trigger、portal、backdrop、viewport、popup），另有 `AlertDialogBody`、放狀態圖示的 `AlertDialogMedia`、`AlertDialogHeader`、`AlertDialogTitle`、`AlertDialogDescription`、`AlertDialogFooter` 與 `AlertDialogClose`。`AlertDialogPortal` 可傳 `container` 放進別的節點。用 `@vital-design/alert-dialog` 安裝。

### 給內嵌與多個側邊欄用的 Sidebar props

#### 元件

- **Sidebar：** 新增幾個選填 props，給放在別的應用頁面裡、或和另一個側邊欄同頁的側邊欄使用：

  - `SidebarProvider` 的 `cookieName` 改用別的 cookie 名稱保存開啟狀態；`cookieName={null}` 不寫 cookie。
  - `SidebarProvider` 的 `isMobile` 取代內建的 `768px` 判斷。`isMobile={false}` 永遠不切換成行動版 Sheet。
  - `SidebarTrigger` 可以傳 `children` 換掉 icon，傳 `render` 換成別的元素，例如 `render={<Button variant="ghost" size="icon-md" />}`。換上去的元素保留自己的外觀。在 `onClick` 裡呼叫 `event.preventDefault()` 就不會切換。
  - `Sidebar` 可以傳 `render` 換掉根元素，例如 `<aside />` 或 `<nav />`。行動版的面板是 Sheet，會忽略這個 prop。
  - `SidebarMenuButton` 在 `SidebarProvider` 外不再 throw，會當成展開狀態渲染，不顯示 tooltip。

  不傳新 props 時行為和現在一樣。重新安裝 `sidebar` 即可套用。

### 設計清單的狀態、檔案與箭頭 icon

新的 icon item，都是設計畫好的 20×20 frame 圖：

- 狀態：`icon-circle-check`、`icon-circle-check-solid`、`icon-circle-xmark`、`icon-circle-xmark-solid`、`icon-circle-info`、`icon-circle-info-solid`、`icon-circle-exclamation-solid`、`icon-circle-minus-solid`、`icon-circle-question`、`icon-exclamation-solid`、`icon-circle-dashed`、`icon-circle-dot`。
- 檔案與箭頭：`icon-file-lines`、`icon-file-arrow-up-solid`、`icon-arrow-right-long`、`icon-arrow-up-right-from-square`、`icon-arrow-up-right-from-square-solid`。
- 其他：`icon-clock-solid`、`icon-ellipsis-vertical`、`icon-grip-dots-vertical`。

`InfoIcon` 改名為 `CircleInfoIcon`（`@vital-design/icon-circle-info`），跟設計清單一致，並換成設計的圖。舊名稱與舊 registry item 仍可使用但已棄用，`InfoIcon` 只是轉出 `CircleInfoIcon`。請改用新名稱。

換圖：

- `ClockIcon` 換成設計重畫的圖，指針重畫。
- `ClearIcon` 換成設計重畫的圖，圓形改在 frame 正中央（原本偏上 0.25px），× 變大。
- `CalendarDaysIcon` 每邊大約大 0.25px，跟設計稿一致。
- `CircleUserIcon`、`SidebarIcon`、`ThumbtackSolidIcon` 外觀不變，但改成線條繪製，`strokeWidth` prop 可以像其他 icon 一樣調整粗細。

元件變更：

- `data-table`：顯示欄位 popover 的拖曳把手改成 20px 的 `GripDotsVerticalIcon`，不再用六個畫出來的點。
- `sidebar-cloud-04`：Support 項目改用 `CircleInfoIcon`，外部連結標示改用 `ArrowUpRightFromSquareIcon`。

**暫用圖。** 下列 icon 在設計確認正式版之前仍是暫用圖，之後只會換 SVG：

- 設計稿用的是 Font Awesome Pro，先沿用 Vittal 原本的圖：`MagnifyingGlassIcon`、`PlusIcon`、`SpinnerIcon`、`ShieldCheckIcon`、`SquareArrowOutUpRightIcon`。
- Font Awesome Free 的形狀，還沒重繪：`FlagIcon`、`UserIcon`。
- 設計稿裡還沒有：`PanelLeftIcon`。
- 設計已畫好但尚未確認：`XmarkIcon`、`EyeIcon`。

### Tree Select

- **[Tree Select](/zh-tw/docs/blocks/tree-select)：** 新增可搜尋的階層路徑選擇器區塊，用 `Command` 與 `Popover` 組成。傳入一份平面清單，選到葉節點時會回傳它的值與從最上層開始的路徑。它取代原本 Command 頁上的階層選擇器範例。

```bash
npx shadcn@latest add @vital-design/tree-select
```

### 彈出內容的 portal 容器與定位 props

#### 元件

- **Tooltip、Select、Combobox、Autocomplete、Dropdown Menu：** `TooltipContent`、`SelectContent`、`ComboboxContent`、`AutocompleteContent`、`DropdownMenuContent` 與 `DropdownMenuSubContent` 現在和 `PopoverContent` 接受同一組 portal 與定位 props：

  - `portalContainer` 把彈出層放進別的節點（例如 CSS scope 根節點），而不是 `document.body`。
  - `anchor` 讓彈出層對齊觸發器以外的元素。
  - `collisionBoundary`、`collisionPadding`、`collisionAvoidance`、`positionMethod`、`sticky`、`arrowPadding`、`disableAnchorTracking` 轉給 positioner。
  - `keepMounted` 轉給 portal。`SelectContent` 沒有這個 prop，因為 Base UI 的 Select portal 不接受。

  全部都是選填，不傳時行為和現在一樣。`DropdownMenuSubContent` 以前會把 `anchor` 傳到 popup 元素上，現在改用來定位子選單。重新安裝 `tooltip`、`select`、`combobox`、`autocomplete` 或 `dropdown-menu` 即可套用。

### Popover 錨點、portal 容器與定位 props

#### 元件

- **Popover：** `PopoverContent` 新增 `anchor`，popover 可以對齊觸發器以外的元素，也可以完全不用觸發器開啟。另外比照 `DropdownMenuContent` 新增 `portalContainer`，可以把彈出層放進 scope 根節點，而不是 `document.body`。如果你在自己的副本補過這兩個 prop，可以拿掉。見[自訂錨點](/zh-tw/docs/components/popover#custom-anchor)與 [Portal 容器](/zh-tw/docs/components/popover#portal-container)。
- `PopoverContent` 也會把 `collisionBoundary`、`collisionPadding`、`collisionAvoidance`、`positionMethod`、`sticky`、`arrowPadding`、`disableAnchorTracking` 轉給 positioner，`keepMounted` 轉給 portal。全部都是選填，不傳時行為和現在一樣。重新安裝 `popover` 即可套用。

### Table of Contents

#### 元件

- **Table of Contents：** 現在可以從 registry 安裝：`npx shadcn@latest add @vital-design/table-of-contents`。它是一排代表各段落的短線，滑鼠移上去或用鍵盤聚焦時會展開完整的標題清單。見 [Table of Contents](/zh-tw/docs/components/table-of-contents)。

### 暗色顏色 token

重新安裝 theme，取得暗色值：

```bash
npx shadcn@latest add @vital-design/vital-theme
```

亮色值留在 `:root`。祖先元素有 `class="dark"` 時，同一組 custom properties 會換成暗色值；`prefers-color-scheme` 不會切換它們。請看[顏色 → 暗色模式](/zh-tw/docs/design-tokens/colors#dark-mode)。

Primitive 色階，以及引用這些色階的語意 token，都有暗色值。`background`、`card`、`popover` 是 `#232327`，`input` 是 `#444447`。`.dark` 的祖先元素會套用這個紙面色和暗色文字色。`border` 和 `border-overlap` 引用色階，會跟著切換：暗色下分別是白色 0.08 和 `#444447`。

**色階 class 也會切換。** 在 `.dark` 底下，`bg-grayscale-50`、`text-primary-500` 這類色階 class 會變成該色階的暗色值。這是 theme 合約的一部分，所以你自己程式碼裡的色階 class 也會跟著模式改變。Tailwind 固定色和任意值不會：`bg-white` 仍是白色，只留給開關圓點這類標記；`text-white` 也仍是白色。

元件原本用 `bg-white` 畫紙面，暗色下仍是白的。現在改用 `bg-background`，有些元件也一併修正了在暗色紙面上看不清楚的文字。請重新安裝 theme 和你用到的項目：

```bash
npx shadcn@latest add @vital-design/vital-theme
npx shadcn@latest add @vital-design/alert @vital-design/autocomplete @vital-design/button @vital-design/calendar
npx shadcn@latest add @vital-design/card @vital-design/checkbox @vital-design/combobox @vital-design/command
npx shadcn@latest add @vital-design/dialog @vital-design/dropdown-menu @vital-design/field @vital-design/input
npx shadcn@latest add @vital-design/input-group @vital-design/item @vital-design/number-input @vital-design/pagination
npx shadcn@latest add @vital-design/popover @vital-design/radio-group @vital-design/resizable @vital-design/select
npx shadcn@latest add @vital-design/sheet @vital-design/split-button @vital-design/table @vital-design/tag
npx shadcn@latest add @vital-design/textarea @vital-design/time-picker @vital-design/toast @vital-design/toolbar
npx shadcn@latest add @vital-design/tooltip
npx shadcn@latest add @vital-design/data-table @vital-design/sidebar-cloud-01 @vital-design/sidebar-cloud-02 @vital-design/sidebar-cloud-03
npx shadcn@latest add @vital-design/sidebar-cloud-04 @vital-design/sidebar-cloud-05 @vital-design/sidebar-cloud-06
```

Theme 也新增了 `dark:` variant，在 `.dark` 祖先元素底下生效。

已知限制，還在等設計確認：

- `warning-foreground` 跟著灰階文字色切換，暗色下會變白，警告色底上的文字對比不足。其他白色的 foreground（例如 `primary-foreground`）維持白色。
- Avatar 和 Tag 色盤、陰影、漸層沒有暗色值。
- 實心按鈕的文字維持白色。
- sidebar-cloud 區塊的霧面背景維持淺色，暗色下選單文字不易閱讀。
- 資訊色的 Tooltip 和 Toast 維持目前的暗色底色。

### SplitButton 選單

#### 元件

- **SplitButton：** `splitRender` 讓箭頭成為選單的觸發器。在 `DropdownMenu` 裡寫 `<SplitButton splitRender={<DropdownMenuTrigger />}>`，選單的開關與定位都不必自己處理 state 或錨點。`open` 改為選填，`splitLabel` 可設定箭頭的無障礙名稱。既有的 `open` + `splitOnClick` 寫法照常可用。見 [SplitButton](/zh-tw/docs/components/split-button)。重新安裝 `split-button` 才會套用。

### Tag 語意

#### 元件

- **Tag：** 不再渲染 `role="option"` 與 `aria-selected`。可點擊且設定 `selected` 的 Tag，現在會在按鈕上設定 `aria-pressed`。如果測試用 `getByRole('option')` 找 Tag，請改用文字或 `data-slot="tag"` 查詢。重新安裝 `tag` 才會套用。
- **Data Table：** 標籤編輯器的選項改用 `Tag` 顯示，跟儲存格裡的標籤一樣，不再是純文字。重新安裝 `data-table` 才會套用。

### Pagination

- **[Pagination](/zh-tw/docs/components/pagination)：** 新增可組合的頁碼連結、首末頁與前後頁按鈕、停用狀態，以及可開啟隱藏頁碼選單的省略號。導覽用 anchor；原地換頁用 `render` 組合原生按鈕。安裝 `@vital-design/pagination` 時會一併安裝它用到的 angle 圖示。
- **[Table Pagination](/zh-tw/docs/blocks/table-pagination)：** 單列的表格頁尾，含頁碼、跳頁、每頁筆數與目前範圍。列太窄時會隱藏跳頁和每頁筆數。

```bash
npx shadcn@latest add @vital-design/pagination @vital-design/table-pagination
```

### Breadcrumb

#### 元件

- **Breadcrumb：** 現在可以從 registry 以 `breadcrumb` 安裝。見 [Breadcrumb](/zh-tw/docs/components/breadcrumb)。

### Icon 改用設計的命名與 20×20 frame

**破壞性變更：** icon 名稱改成跟設計的 icon 清單一致，舊的 registry item 已移除。

| 舊 item                                    | 新 item                                |
| ----------------------------------------- | ------------------------------------- |
| `@vital-design/icon-chevron-left`         | `@vital-design/icon-angle-left`       |
| `@vital-design/icon-chevron-right`        | `@vital-design/icon-angle-right`      |
| `@vital-design/icon-chevron-double-left`  | `@vital-design/icon-angles-left`      |
| `@vital-design/icon-chevron-double-right` | `@vital-design/icon-angles-right`     |
| `@vital-design/icon-chevron-down`         | `@vital-design/icon-angle-down`       |
| `@vital-design/icon-chevron-up`           | `@vital-design/icon-angle-up`         |
| `@vital-design/icon-close`                | `@vital-design/icon-xmark`            |
| `@vital-design/icon-disabled`             | `@vital-design/icon-ban`              |
| `@vital-design/icon-calendar`             | `@vital-design/icon-calendar-days`    |
| `@vital-design/icon-search`               | `@vital-design/icon-magnifying-glass` |

把 import 改成新的元件名稱：`AngleLeftIcon`、`AngleRightIcon`、`AnglesLeftIcon`、`AnglesRightIcon`、`AngleDownIcon`、`AngleUpIcon`、`XmarkIcon`、`BanIcon`、`CalendarDaysIcon`、`MagnifyingGlassIcon`。重新安裝用到的元件；原本依賴舊 item 的元件，現在都改依賴新 item。

caret 加上 `Solid` 後綴，因為沒有後綴的名稱代表 Regular：`CaretDownIcon`、`CaretUpIcon` 改成 `CaretDownSolidIcon`、`CaretUpSolidIcon`（`@vital-design/icon-caret-down-solid`、`@vital-design/icon-caret-up-solid`）。舊名稱與舊 registry item 仍可使用但已棄用，`CaretDownIcon` 只是轉出 `CaretDownSolidIcon`。請改用新名稱。

新的 icon item：`icon-angle-down-solid`、`icon-angle-up-solid`、`icon-angle-left-solid`、`icon-angle-right-solid`、`icon-angle-left-to-line`、`icon-angle-right-to-line`、`icon-check-solid`、`icon-minus-solid`、`icon-bars`、`icon-circle-user`、`icon-home`、`icon-inbox`、`icon-life-ring`、`icon-planet-ringed`、`icon-sidebar`、`icon-thumbtack`、`icon-thumbtack-solid`、`icon-bell-slash`、`icon-caret-left-solid`、`icon-caret-right-solid`、`icon-note`、`icon-placeholder`、`icon-placeholder-solid`。`PlaceholderIcon` 是設計稿的 `*icons`，表示這個位置可以放任何 icon。見 [Icons → Regular 與 Solid](/zh-tw/docs/components/icons#regular-and-solid)。

所有 icon 現在都是四周留白的 20×20 frame，`size-*` 設定的是 frame 大小，不是圖形大小。元件裡的 icon 改照 Figma frame：`Button` 裡的 icon（`data-icon`）是 18px（`md`、`icon-md`）與 20px（`lg`、`icon-lg`），沒有 margin；`Sidebar` 選單 icon 是 20px。有自訂 icon 尺寸的話，請照新的 frame 檢查。

依設計清單調整的元件：

- `checkbox` 改用 `CheckSolidIcon` 與 `MinusSolidIcon`。
- `number-input` 的加減鈕改用 `CaretUpSolidIcon` 與 `CaretDownSolidIcon`。
- `split-button` 在白底主題用 regular angle，在色底主題用 solid angle。
- angle、angles 與 angle-to-line 改用設計重畫的圖，圖形在 20px frame 裡從 8.3px 高變成 10px，`calendar` 與 `split-button` 看得出來。
- `EllipsisIcon` 拿掉內建的 0.55 填色透明度，跟其他 icon 一樣吃文字顏色。`breadcrumb` 收合的 ellipsis 現在是 `grayscale-500`，跟其他非目前的項目一樣。如果你加了 `[fill-opacity:1]` 蓋回來，可以拿掉。
- `data-table` 的群組列改用 20px 的 `CaretDownSolidIcon`（收合時旋轉），popover 選項的勾改用 `CheckSolidIcon`，跟 `checkbox` 一致。浮動工具列的關閉 icon 是 20px，新增列的加號是 18px。

**暫用圖。** 下列 icon 的名稱與尺寸不會再變，但圖形是暫用版，等設計畫好正式版後只會換 SVG：

- 設計稿用的是 Font Awesome Pro，先沿用 Vittal 原本的圖：`MagnifyingGlassIcon`、`PlusIcon`、`SpinnerIcon`、`ShieldCheckIcon`、`SquareArrowOutUpRightIcon`。
- Font Awesome Free 的形狀，還沒重繪：`ClockIcon`、`FlagIcon`、`UserIcon`、`EllipsisIcon`。
- 設計稿裡還沒有：`InfoIcon`、`ClearIcon`、`PanelLeftIcon`。
- 設計已畫好但尚未確認：`XmarkIcon`、`AngleLeftIcon`、`AngleRightIcon`（含 Solid）、`AnglesLeftIcon`、`AnglesRightIcon`、`CircleUserIcon`、`ThumbtackSolidIcon`。

### 邊框 token

`--border` 改為 0.08 的細線（`grayscale-opacity-200`），也就是 Figma 分隔線用的顏色。原本是實色 `#DEDEE2`。新增的 `--border-overlap` 保留實色 `#DEDEE2`，給會相疊或交叉的邊線使用；半透明的線疊在一起會變深。用法是 `border-border-overlap`。

Theme 也設定了預設邊框色，沒有指定顏色的 `border`、`border-t`、`border-b` 會畫出 `--border` 細線。以前 Tailwind v4 會用文字顏色畫。

Avatar、`AvatarGroupCount` 與 Data Table 區塊的群組軌道改用 `--border-overlap`，外觀和以前一樣。Dialog 頁尾的分隔線，以及你拿來當分隔線的 `border-border`，會變淡。包住 `Field` 的 `FieldLabel`（選項卡片版型）用沒有顏色的 `border` 畫外框，也會從文字顏色變成細線。請重新安裝 theme 與這些項目：

```bash
npx shadcn@latest add @vital-design/vital-theme
npx shadcn@latest add @vital-design/avatar
```

### Data Table 區塊

**破壞性變更。** 三個資料表格區塊改由一個通用區塊 `@vital-design/data-table` 取代。你傳入自己的 `data` 與 `columns`；它可以依任何欄位分群，最多兩層，每個群組都有新增列。另外有搜尋、排序、可調整寬度與順序的欄位、含浮動工具列的列選取，以及行內與 popover 儲存格編輯。勾選欄與操作欄固定在兩側，其他欄位捲到下方時會出現陰影。附上的覆核任務範例示範怎麼接起來。區塊用到新的 `@vital-design/icon-gear`。

以下 id 已停用並從 registry 移除：`@vital-design/data-table-group-01`（candidate tree）、`@vital-design/data-table-group-02`（ESG emission tree）與 `@vital-design/data-table-group-04`（editable cells）。已經安裝的副本仍可使用，因為 block 是你自己的程式碼。要換過來，請安裝新區塊並把你的欄位與資料搬進去；用欄位分群取代固定的樹狀列。尚未搬過來的功能：群組標題的筆數、多於一個的左側釘選欄，以及 `columnResizeMode="onEnd"`。

```bash
npx shadcn@latest add @vital-design/data-table
```

見 [Data Table](/zh-tw/docs/blocks/data-table)。

### 行動裝置上的 Dialog 與 Sheet 高度

#### 元件

- **Dialog：** popup 的最大高度改為跟隨所在的 viewport（`max-h-full`），不再用 `calc(100vh-2rem)`。在行動瀏覽器上，網址列顯示時 `100vh` 比可視區域高，較高的 dialog 會被工具列蓋住，底部間距也會消失。現在會保留 viewport 的 1rem padding，內容在內部捲動。若你曾自行加上 `max-h-[calc(100dvh-…)]` 來繞過這個問題，可以拿掉。重新安裝 `dialog` 才會拿到這次變更。
- **Sheet：** `top` 與 `bottom` sheet 的上限改為 `80dvh`（原本是 `80vh`），與 `left`、`right` sheet 已在使用的 `h-dvh` 一致。重新安裝 `sheet` 才會拿到這次變更。

## 2026 年 10 月

### React 19

Registry 與文件站在 React 19 上開發與測試。新專案請使用 React 19。見 [安裝](/zh-tw/docs/getting-started/installation)。

### Link button

#### 元件

- **Button：** 新增 `LinkButton`，外觀與按鈕相同的連結。它共用 Button 的變體、主題與尺寸，渲染 `<a>`（或透過 `render` 使用路由連結），並保留連結語意。不要用 `<Button nativeButton={false} render={<a />}>`，那個寫法會把連結報成按鈕。見 [Button → Link](/zh-tw/docs/components/button#link)。

### Table 斑馬紋與欄寬調整

#### Table

[Table](/zh-tw/docs/components/table) 可以替表身列上斑馬紋。`striped` 畫偶數列。`striped="odd"` 畫另一組列。在 table 上設定 `--table-stripe` 與 `--table-row-hover` 可改顏色。

重新安裝 table 才會拿到這次變更：

```bash
npx shadcn@latest add @vital-design/table
```

**破壞性變更：** hover、展開與選取列的背景不再使用 `bg-grayscale-opacity-100`。它們改讀 `--table-row-hover`。沒有開啟 `striped` 時，這個變數仍退回 `--grayscale-opacity-100`，所以預設外觀不變。

- `hover:bg-grayscale-opacity-100` → `hover:bg-[var(--table-row-hover,var(--grayscale-opacity-100))]`
- `data-[state=selected]:bg-grayscale-opacity-100` → `data-[state=selected]:bg-[var(--table-row-hover,var(--grayscale-opacity-100))]`

`TableHead` 現在是 `position: relative`。絕對定位的子元素會對齊標題儲存格。如果你的元素原本對齊儲存格外面的祖先，請改對齊這個儲存格。

#### Icons

Caret up 與 caret down 是新的 registry icon。見 [Icons](/zh-tw/docs/components/icons)。

```bash
npx shadcn@latest add @vital-design/icon-caret-up
npx shadcn@latest add @vital-design/icon-caret-down
```

#### 資料表格

> 這兩個 block 已停用，請改用 [Data Table](/zh-tw/docs/blocks/data-table)。下方指令僅適用於當時的版本。

Data Table group 01 與 group 02 可以調整欄寬。拖曳標題邊緣。`columnResizeMode` 預設是 `onChange`。欄位很多、又有釘選欄的寬表，用 `onEnd`，放開才更新欄寬。

兩個 block 都要重新安裝。Group 02 的排序圖示從 chevron up 換成這一對 caret，並移除 `@vital-design/icon-chevron-up`。`@vital-design/icon-chevron-down` 仍用於列的軌道。排序標籤會截斷，欄變窄時 caret 仍然看得到。

```bash
npx shadcn@latest add @vital-design/data-table-group-01
npx shadcn@latest add @vital-design/data-table-group-02
```

## 2026 年 9 月

### Registry 上線 vittal.design

文件站與相容 shadcn 的 registry 現在一起發佈在 [vittal.design](https://vittal.design)。這一則是當時可用內容的快照。之後的紀錄只列有變更的部分。

#### 安裝

加入 registry，再用 shadcn CLI 安裝項目。見 [安裝](/zh-tw/docs/getting-started/installation)。

```bash
npx shadcn@latest add @vital-design/button
```

Registry URL：`https://vittal.design/r/{name}.json`

#### 元件

**基礎：** [Alert](/zh-tw/docs/components/alert)、[Avatar](/zh-tw/docs/components/avatar)、[Badge](/zh-tw/docs/components/badge)、[Button](/zh-tw/docs/components/button)、[Button Group](/zh-tw/docs/components/button-group)、[Chip](/zh-tw/docs/components/chip)、[Icons](/zh-tw/docs/components/icons)、[Item](/zh-tw/docs/components/item)、[Label](/zh-tw/docs/components/label)、[Separator](/zh-tw/docs/components/separator)、[Skeleton](/zh-tw/docs/components/skeleton)、[Spinner](/zh-tw/docs/components/spinner)、[Split Button](/zh-tw/docs/components/split-button)、[Tag](/zh-tw/docs/components/tag)

**輸入：** [Checkbox](/zh-tw/docs/components/checkbox)、[Editable](/zh-tw/docs/components/editable)、[Field](/zh-tw/docs/components/field)、[Input](/zh-tw/docs/components/input)、[Number Input](/zh-tw/docs/components/number-input)、[Radio Group](/zh-tw/docs/components/radio-group)、[Search Bar](/zh-tw/docs/components/search-bar)、[Slider](/zh-tw/docs/components/slider)、[Switch](/zh-tw/docs/components/switch)、[Textarea](/zh-tw/docs/components/textarea)

**選擇器與選單：** [Autocomplete](/zh-tw/docs/components/autocomplete)、[Calendar](/zh-tw/docs/components/calendar)、[Combobox](/zh-tw/docs/components/combobox)、[Command](/zh-tw/docs/components/command)、[Dropdown Menu](/zh-tw/docs/components/dropdown-menu)、[Popover](/zh-tw/docs/components/popover)、[Select](/zh-tw/docs/components/select)、[Time Picker](/zh-tw/docs/components/time-picker)

**覆蓋層與回饋：** [Dialog](/zh-tw/docs/components/dialog)、[Sheet](/zh-tw/docs/components/sheet)、[Toast](/zh-tw/docs/components/toast)、[Tooltip](/zh-tw/docs/components/tooltip)

**版面與資料：** [Card](/zh-tw/docs/components/card)、[Collapsible](/zh-tw/docs/components/collapsible)、[Progress](/zh-tw/docs/components/progress)、[Resizable](/zh-tw/docs/components/resizable)、[Scroll Area](/zh-tw/docs/components/scroll-area)、[Sidebar](/zh-tw/docs/components/sidebar)、[Table](/zh-tw/docs/components/table)、[Tabs](/zh-tw/docs/components/tabs)、[Toolbar](/zh-tw/docs/components/toolbar)

#### 區塊

- Cloud Sidebar：[flat](/zh-tw/docs/blocks/sidebar/cloud/flat)、[inline submenus](/zh-tw/docs/blocks/sidebar/cloud/inline-submenus)、[collapsible submenus](/zh-tw/docs/blocks/sidebar/cloud/collapsible-submenus)、[dropdown submenus](/zh-tw/docs/blocks/sidebar/cloud/dropdown-submenus)、[secondary nav](/zh-tw/docs/blocks/sidebar/cloud/secondary-nav)、[header actions](/zh-tw/docs/blocks/sidebar/cloud/header-actions)
- Data Table：group 01、group 02、group 04（現已整併為 [Data Table](/zh-tw/docs/blocks/data-table)）

#### 設計變數

[色彩](/zh-tw/docs/design-tokens/colors)、[字體](/zh-tw/docs/design-tokens/typography)、[圓角](/zh-tw/docs/design-tokens/radius) 與 [效果](/zh-tw/docs/design-tokens/effects) 隨 registry 主題以 CSS 變數提供。

#### 平台

- 元件使用 **Base UI** primitive 與 **Tailwind CSS 4**
- 樣式隔離遵循 [Tailwind CSS 設定](/zh-tw/docs/getting-started/tailwind-setup) 裡的 `data-slot` 約定
- Agent 索引：[llms.txt](/llms.txt)
