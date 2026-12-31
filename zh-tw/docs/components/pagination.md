# Pagination

> 可自由組合的分頁導覽，提供頁碼連結、第一頁與最後一頁按鈕，以及省略頁碼的選單。

## 預覽

```tsx
import {
  Pagination,
  PaginationContent,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/Pagination';
import { useState } from 'react';

const totalPages = 5;

export function PaginationExample() {
  const [page, setPage] = useState(2);

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationFirst
            render={<button type="button" />}
            disabled={page === 1}
            onClick={() => setPage(1)}
          />
        </PaginationItem>
        <PaginationItem>
          <PaginationPrevious
            render={<button type="button" />}
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          />
        </PaginationItem>
        {[1, 2, 3, 4, 5].map((value) => (
          <PaginationItem key={value}>
            <PaginationLink
              render={<button type="button" />}
              aria-label={`Page ${value}`}
              isActive={page === value}
              onClick={() => setPage(value)}
            >
              {value}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext
            render={<button type="button" />}
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          />
        </PaginationItem>
        <PaginationItem>
          <PaginationLast
            render={<button type="button" />}
            disabled={page === totalPages}
            onClick={() => setPage(totalPages)}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
```

## 安裝

[設定 registry](/zh-tw/docs/getting-started/installation) 後，執行以下指令安裝 Pagination。

```bash
npx shadcn@latest add @vital-design/pagination
```

registry 會一併安裝主題、工具函式和 Pagination 用到的五個圖示，不必安裝整套圖示。

## 用法

用 `Pagination` 建立導覽區域，在 `PaginationContent` 清單中為每個控制項加上 `PaginationItem`。`PaginationLink` 預設會產生 `<a>` 元素。在目前頁碼上設定 `isActive`，即可加上 `aria-current="page"`。

```tsx
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/Pagination';

export function PaginationLinksExample() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="?page=1">
            Previous
          </PaginationPrevious>
        </PaginationItem>
        {[1, 2, 3].map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              href={`?page=${page}`}
              isActive={page === 2}
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext href="?page=3">Next</PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
```

## 用戶端分頁

如果只要更新畫面中的資料，可以透過 `render` 使用原生按鈕，並自行管理目前頁碼。按鈕保留原生的 Enter 鍵與空白鍵操作。頁首的預覽採用這種做法，切換到「程式碼」分頁即可查看完整範例。

Pagination 不會計算頁碼範圍、載入資料或記錄目前頁碼。請在使用分頁的頁面中統一管理總頁數、要顯示的頁碼及資料更新。

## 更多頁碼

用 `PaginationEllipsis` 表示省略的頁碼，並傳入該段頁碼和 `onPageSelect`。按下省略號按鈕即可開啟選單，從中選擇要前往的頁面。

範例每組顯示五個頁碼。在同一組內切換頁面時，顯示的頁碼範圍不會改變。當兩側都有省略號時，第一頁和最後一頁的頁碼分別列在兩側的選單中，也可以按圖示按鈕直接跳到第一頁或最後一頁。頁碼達三位數時，按鈕會自動加寬。

```tsx
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/Pagination';
import { useState } from 'react';

const totalPages = 200;

export function PaginationMorePagesExample() {
  const [page, setPage] = useState(121);
  const current = Math.min(Math.max(page, 1), totalPages);
  const groupStart = Math.floor((current - 1) / 5) * 5 + 1;
  const groupEnd = Math.min(totalPages, groupStart + 4);
  const hasLeftGap = groupStart > 1;
  const hasRightGap = groupEnd < totalPages;
  const bothGaps = hasLeftGap && hasRightGap;
  const pages = Array.from(
    { length: groupEnd - groupStart + 1 },
    (_, index) => groupStart + index,
  );
  const leadingPage = hasLeftGap && !bothGaps ? 1 : undefined;
  const trailingPage =
    hasRightGap && !bothGaps ? totalPages : undefined;
  const leftHidden = hasLeftGap
    ? Array.from(
        { length: groupStart - (bothGaps ? 1 : 2) },
        (_, index) => (bothGaps ? 1 : 2) + index,
      )
    : [];
  const rightHidden = hasRightGap
    ? Array.from(
        {
          length: (bothGaps ? totalPages : totalPages - 1) - groupEnd,
        },
        (_, index) => groupEnd + 1 + index,
      )
    : [];

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationFirst
            render={<button type="button" />}
            disabled={page === 1}
            onClick={() => setPage(1)}
          />
        </PaginationItem>
        <PaginationItem>
          <PaginationPrevious
            render={<button type="button" />}
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          />
        </PaginationItem>
        {leadingPage !== undefined && (
          <PaginationItem>
            <PaginationLink
              render={<button type="button" />}
              aria-label={`Page ${leadingPage}`}
              isActive={page === leadingPage}
              onClick={() => setPage(leadingPage)}
            >
              {leadingPage}
            </PaginationLink>
          </PaginationItem>
        )}
        {leftHidden.length > 0 && (
          <PaginationItem>
            <PaginationEllipsis
              pages={leftHidden}
              onPageSelect={setPage}
            />
          </PaginationItem>
        )}
        {pages.map((value) => (
          <PaginationItem key={value}>
            <PaginationLink
              render={<button type="button" />}
              aria-label={`Page ${value}`}
              isActive={page === value}
              onClick={() => setPage(value)}
            >
              {value}
            </PaginationLink>
          </PaginationItem>
        ))}
        {rightHidden.length > 0 && (
          <PaginationItem>
            <PaginationEllipsis
              pages={rightHidden}
              onPageSelect={setPage}
            />
          </PaginationItem>
        )}
        {trailingPage !== undefined && (
          <PaginationItem>
            <PaginationLink
              render={<button type="button" />}
              aria-label={`Page ${trailingPage}`}
              isActive={page === trailingPage}
              onClick={() => setPage(trailingPage)}
            >
              {trailingPage}
            </PaginationLink>
          </PaginationItem>
        )}
        <PaginationItem>
          <PaginationNext
            render={<button type="button" />}
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          />
        </PaginationItem>
        <PaginationItem>
          <PaginationLast
            render={<button type="button" />}
            disabled={page === totalPages}
            onClick={() => setPage(totalPages)}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
```

「程式碼」分頁包含計算頁碼範圍的範例。這段邏輯由使用 Pagination 的頁面負責。

## 第一頁、最後一頁與停用狀態

`PaginationFirst` 和 `PaginationLast` 的 API 與 `PaginationPrevious` 和 `PaginationNext` 相同。每個控制項都要放在各自的 `PaginationItem` 中。

```tsx
<PaginationItem>
  <PaginationFirst
    render={<button type="button" />}
    disabled={page === 1}
    onClick={() => setPage(1)}
  />
</PaginationItem>
<PaginationItem>
  <PaginationLast
    render={<button type="button" />}
    disabled={page === totalPages}
    onClick={() => setPage(totalPages)}
  />
</PaginationItem>
```

設定 `disabled` 後，滑鼠左鍵和中鍵都無法觸發該控制項，按 Tab 鍵也會略過它。預設的連結會移除 `href`，但保留連結語意，並以 `aria-disabled` 標示停用狀態。若只設定 `aria-disabled`，元件會傳遞該屬性，仍可觸發操作。

## 狀態

只有一頁時，所有換頁按鈕都會停用。在由右至左（RTL）的版面中，箭頭方向會左右反轉。

```tsx
import {
  Pagination,
  PaginationContent,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/Pagination';

const states = [
  { label: 'Single page', page: 1, totalPages: 1 },
  { label: 'Right to left', page: 2, totalPages: 5, dir: 'rtl' },
] as const;

export function PaginationStatesExample() {
  return (
    <div className="grid w-fit grid-cols-[auto_auto] items-center gap-x-6 gap-y-3 text-body text-grayscale-opacity-700">
      {states.map((state) => (
        <div key={state.label} className="contents">
          <span>{state.label}</span>
          <div dir={'dir' in state ? state.dir : undefined}>
            <Pagination aria-label={state.label}>
              <PaginationContent>
                <PaginationItem>
                  <PaginationFirst
                    render={<button type="button" />}
                    disabled={state.page === 1}
                  />
                </PaginationItem>
                <PaginationItem>
                  <PaginationPrevious
                    render={<button type="button" />}
                    disabled={state.page === 1}
                  />
                </PaginationItem>
                {Array.from(
                  { length: state.totalPages },
                  (_, index) => index + 1,
                ).map((value) => (
                  <PaginationItem key={value}>
                    <PaginationLink
                      render={<button type="button" />}
                      aria-label={`Page ${value}`}
                      isActive={state.page === value}
                    >
                      {value}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext
                    render={<button type="button" />}
                    disabled={state.page === state.totalPages}
                  />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLast
                    render={<button type="button" />}
                    disabled={state.page === state.totalPages}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </div>
      ))}
    </div>
  );
}
```

## 文字標籤與路由連結

換頁按鈕預設只顯示圖示。透過 `children` 加入畫面上顯示的文字，並用 `aria-label` 設定符合使用者語言的無障礙名稱。

```tsx
<PaginationPrevious href="?page=1" aria-label="上一頁">
  上一頁
</PaginationPrevious>
<PaginationNext href="?page=3" aria-label="下一頁">
  下一頁
</PaginationNext>
```

透過 `render` 傳入路由元件，Pagination 會保留連結語意。以下以 Next.js 為例。

```tsx
import { PaginationLink } from '@/components/ui/Pagination';
import Link from 'next/link';

<PaginationLink render={<Link href="/products?page=2" />} isActive>
  2
</PaginationLink>;
```

[Table Pagination](/zh-tw/docs/blocks/table-pagination) 將分頁控制項、跳頁欄位和每頁筆數選單排在表格頁尾的同一列。寬度不足時，跳頁欄位和每頁筆數選單會自動隱藏。

若要自訂頁尾，可搭配 [Input](/zh-tw/docs/components/input) 和 [Select](/zh-tw/docs/components/select)。請檢查頁碼是否在有效範圍內，並在每頁筆數或查詢結果總數改變時更新目前頁碼。

## Props

### Pagination、PaginationContent 與 PaginationItem

這三個元件分別產生 `nav`、`ul` 和 `li`，支援 `className`，也會傳遞原生屬性和 ref。`Pagination` 預設使用 `aria-label="pagination"`。同一頁有多組分頁時，請為每個導覽區域設定不同的名稱。

### PaginationLink

| Prop        | 型別                                | 預設值     | 說明                                 |
| ----------- | --------------------------------- | ------- | ---------------------------------- |
| `href`      | `string`                          | —       | 預設連結的目標網址                          |
| `isActive`  | `boolean`                         | `false` | 醒目顯示目前頁碼，並設定 `aria-current="page"` |
| `disabled`  | `boolean`                         | `false` | 停用點擊，讓 Tab 鍵略過此控制項，並移除預設連結的 `href` |
| `render`    | `ReactElement \| render function` | —       | 使用路由連結或原生按鈕                        |
| `children`  | `ReactNode`                       | —       | 頁碼或自訂內容                            |
| `className` | `string`                          | —       | 額外的 CSS 類別                         |
| `...props`  | 連結屬性                              | —       | 原生屬性、事件與 ref                       |

### 換頁控制項

`PaginationFirst`、`PaginationPrevious`、`PaginationNext` 和 `PaginationLast` 都支援 `PaginationLink` 的 props。每個控制項都有圖示和預設的無障礙名稱，例如「Go to next page」。可用 `children` 加入文字標籤，並用 `aria-label` 覆寫無障礙名稱。RTL 版面中的箭頭方向會左右反轉。

### PaginationEllipsis

按下省略號按鈕即可開啟選單。`pages` 是該段省略的頁碼清單，選取頁碼時會呼叫 `onPageSelect`。傳入字串形式的 `children` 可覆寫預設的無障礙名稱「More pages」，按鈕仍顯示省略號圖示。

### Data Slots

每個公開元件都有固定的 slot，分別為 `pagination`、`pagination-content`、`pagination-item`、`pagination-link`、`pagination-first`、`pagination-previous`、`pagination-next`、`pagination-last` 和 `pagination-ellipsis`。
