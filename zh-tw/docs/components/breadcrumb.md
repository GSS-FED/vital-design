# Breadcrumb

> 一串連結，顯示目前頁面在網站階層中的位置。

## 預覽

```tsx
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/Breadcrumb';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu';

export function BreadcrumbExample() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#projects">Projects</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <BreadcrumbLink
                  render={<button type="button" />}
                  aria-label="Show hidden pages"
                  className="inline-flex items-center data-[popup-open]:text-primary-400"
                />
              }
            >
              <BreadcrumbEllipsis className="text-inherit" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" sideOffset={10}>
              <DropdownMenuItem render={<a href="#website" />}>
                Website
              </DropdownMenuItem>
              <DropdownMenuItem render={<a href="#analytics" />}>
                Analytics
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#reports">Reports</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
```

## 用法

目前頁面用 `BreadcrumbPage`。它不是連結，並會設定 `aria-current="page"`。

被收起的層級在 [`DropdownMenu`](/zh-tw/docs/components/dropdown-menu) 裡打開，所以也要從 registry 加入 `dropdown-menu`。路徑很短時，拿掉省略符號，直接列出每一層。

## 路由連結

`BreadcrumbLink` 預設渲染 `<a>`。要用路由的連結時，透過 `render` 傳入：

```tsx
import { Link } from 'react-router-dom';

<BreadcrumbLink render={<Link to="/projects" />}>
  專案
</BreadcrumbLink>;
```

## 尺寸

`size` 設在 `Breadcrumb` 或 `BreadcrumbList`，不要兩邊都設。預設是 `sm`。

`Breadcrumb` 會把 `size` 寫入 `nav` 的 `data-size`，清單的字級也會跟著調整。若 `BreadcrumbList` 是直接子元件，或外層只有 React Fragment，也可以在清單上設定 `size`，`nav` 會沿用這個值。若清單外還包了其他元件，請直接在 `Breadcrumb` 上設定 `size`。否則 `nav` 無法讀取清單的 `size`，也不會將 `data-size` 設為預設值 `sm`，清單仍會套用自己的字級。

如果兩個元件的 `size` 設定不同，實際字級以 `nav` 為準，清單仍會保留自己的 `data-size`。

```tsx
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/Breadcrumb';

export function BreadcrumbSizesExample() {
  return (
    <div className="flex flex-col gap-6">
      {(['lg', 'sm'] as const).map((size) => (
        <Breadcrumb key={size} size={size}>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#projects">
                Projects
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#reports">Reports</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Settings</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      ))}
    </div>
  );
}
```

## 收合層級

路徑很深時，用 `BreadcrumbEllipsis` 取代隱藏的層級。

```tsx
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/Breadcrumb';

export function BreadcrumbCollapsedExample() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#projects">Projects</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#reports">Reports</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
```

## 下拉選單

要讓人打開被收起的層級時，把 `BreadcrumbEllipsis` 放進 [`DropdownMenu`](/zh-tw/docs/components/dropdown-menu) 的觸發按鈕。

觸發按鈕用 `BreadcrumbLink` 搭配 `render={<button type="button" />}` 渲染，沿用連結的顏色、hover 與 focus 樣式。`BreadcrumbEllipsis` 只會念出「More」，所以觸發按鈕要有說明用途的名稱。每個被收起的層級用連結渲染。

```tsx
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/Breadcrumb';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu';

export function BreadcrumbDropdownExample() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#projects">Projects</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <BreadcrumbLink
                  render={<button type="button" />}
                  aria-label="Show hidden pages"
                  className="inline-flex items-center data-[popup-open]:text-primary-400"
                />
              }
            >
              <BreadcrumbEllipsis className="text-inherit" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" sideOffset={10}>
              <DropdownMenuItem render={<a href="#website" />}>
                Website
              </DropdownMenuItem>
              <DropdownMenuItem render={<a href="#analytics" />}>
                Analytics
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
```

## 組成

| Part                  | 元素     | 說明                                                              |
| --------------------- | ------ | --------------------------------------------------------------- |
| `Breadcrumb`          | `nav`  | 導覽地標。`aria-label` 預設為 `breadcrumb`。可設 `size`：`'sm'`（預設）或 `'lg'` |
| `BreadcrumbList`      | `ol`   | 層級的有序清單。可設 `size`。nav 也有 `size` 時，字級跟 nav                       |
| `BreadcrumbItem`      | `li`   | 一個層級                                                            |
| `BreadcrumbLink`      | `a`    | 連到上層的連結。路由連結用 `render` 傳入                                       |
| `BreadcrumbPage`      | `span` | 目前頁面，帶 `aria-current="page"`                                    |
| `BreadcrumbSeparator` | `li`   | 層級間的分隔。傳 `children` 可替換箭頭                                       |
| `BreadcrumbEllipsis`  | `span` | 標示隱藏的層級。傳 `children` 可替換省略圖示。放進 `DropdownMenu` 的觸發按鈕可打開這些層級     |

每個 part 也接受其元素的 props。
