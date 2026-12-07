# 建立新元件

建立一個符合專案規範的新 React 元件。

## 使用方式

```
/new-component <ComponentName>
```

## 執行步驟

1. **建立元件目錄**

   ```
   src-v2/components/<component-name>/
   ```

2. **建立 ComponentName.tsx**

   - Props 類型直接 inline 定義（`export type ComponentNameProps = {...}`）
   - 會轉發 DOM `ref` 的元件從 props 接收 `ref`（搭配 `Ref<ComponentRef<...>>`），不要用 `forwardRef` 或 `ElementRef`
   - 檔案有呼叫 hook 時，第一行寫 `'use client'`
   - 使用 named export，不要 default export
   - 使用 `cn()` 合併類名（`@/lib/utils`）
   - 有 CVA 時用 `CvaProps<VariantProps<typeof xVariants>>`，不要手寫重複 union、不要直接 intersect 原始 `VariantProps`；不要 export `xVariants` helper。CVA 講不了的限制（必填、內部軸、互斥）再疊上去
   - 遵循 import 順序規範
   - Icon 使用完整路徑（例：`@/icons/MagnifyingGlassIcon`），禁止 barrel import
   - 不新增 component-level `types.ts`；跨檔案共用型別時從元件 `.tsx` import type
   - 每個 exported styled DOM part 加 `data-slot`（見 `.agents/RULES.md`）。字面 `data-slot` 放在 `{...props}` 前面；由 prop 算出的 `data-*` 放在展開後面

3. **建立 ComponentName.test.tsx**

   - 基本渲染測試
   - Props 測試
   - 事件處理測試

4. **建立文件範例**（照 `add-docs` skill）

   - `examples/ComponentNameExample.tsx` 與各變體的 `ComponentName<Variant>Example.tsx`
   - 靜態狀態集中在 `ComponentNameStatesExample.tsx`；打開或互動後的狀態寫在 `ComponentName.vrt.test.tsx`

5. **執行驗證**
   ```bash
   pnpm run lint
   pnpm run lint:design
   pnpm run test
   ```

## 範例

建立 `Badge` 元件：

```
/new-component Badge
```

將建立：

- `src-v2/components/badge/Badge.tsx`（Props 類型 inline 定義於此）
- `src-v2/components/badge/Badge.test.tsx`
- `src-v2/components/badge/examples/BadgeExample.tsx` 等文件範例

## 注意事項

- 元件名稱使用 PascalCase
- 目錄名稱使用 kebab-case
- 確保包含無障礙支援（aria attributes）
- Navigation parts 參考 `Breadcrumb` / `Pagination`：保留 anchor 語意，client-side action 用 `render` 組合原生 button，頁面資料與頁碼計算留在使用端。
- 樣式使用 CSS variables（`var(--primary-500)`）或 Tailwind utility class，禁止引入 JS 常數
