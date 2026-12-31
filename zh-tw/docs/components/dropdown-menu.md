# DropdownMenu

> 每一項都會觸發 callback 的動作選單。項目是在執行動作，不是綁定表單值。

## 預覽

```tsx
import { Button } from '@/components/ui/Button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu';
import { AngleDownIcon } from '@/components/icons/AngleDownIcon';

export function DropdownMenuExample() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button theme="default">
            Account
            <AngleDownIcon data-icon="inline-end" />
          </Button>
        }
      />
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>My account</DropdownMenuLabel>
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuItem>Billing</DropdownMenuItem>
          <DropdownMenuItem>Team</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Support</DropdownMenuLabel>
          <DropdownMenuItem>Documentation</DropdownMenuItem>
          <DropdownMenuItem disabled>Contact sales</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```

## 用法

`DropdownMenu` 是 Base UI Menu 的薄樣式包裝。用來下指令，不用來選值。觸發器是 render prop，也不限定元素：透過 `render` 傳入任何元素（按鈕、只有圖示的按鈕，或其他）。`SplitButton` 請看 [SplitButton 配方](#splitbutton-recipe)。

相關項目放進 `DropdownMenuGroup` 並加上 `DropdownMenuLabel`，群組之間用 `DropdownMenuSeparator` 分隔。暫時不能執行的項目設定 `disabled`。

只用來打開選單的觸發器是 Default 按鈕，文字後面放 `AngleDownIcon`（`data-icon="inline-end"`）。預覽用到 `Button` 與 `AngleDownIcon`，也要從 registry 加入 `button` 與 `icon-angle-down`。

## 何時使用

| 需求                      | 使用                    |
| ----------------------- | --------------------- |
| **動作選單**，每一項觸發 callback | **`DropdownMenu`**    |
| 平面值選擇器                  | `Select`              |
| 可搜尋的值選擇器或標籤選擇器          | `Combobox`            |
| 階層路徑選擇器                 | `Command` + `Popover` |
| 任意內容的浮動面板               | `Popover`             |

關鍵差別：`DropdownMenu` 的項目是**指令**（每一項觸發副作用），不是值。沒有值綁定，一般項目也沒有選取狀態，選取後預設會關閉選單。

不要只為了換一種觸發器，就把 `Select`、`Combobox` 或自訂的 `Command` 選擇器包進 `DropdownMenu`。直接用選擇器 primitive，並自訂它自己的觸發器。

## 搭配圖示

在文字前放圖示，並加上 `data-icon="inline-start"`。

```tsx
import { Button } from '@/components/ui/Button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu';
import { CheckIcon } from '@/components/icons/CheckIcon';
import { MagnifyingGlassIcon } from '@/components/icons/MagnifyingGlassIcon';

export function DropdownMenuWithIconsExample() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button>Quick actions</Button>} />
      <DropdownMenuContent>
        <DropdownMenuItem>
          <MagnifyingGlassIcon
            data-icon="inline-start"
            className="size-3.5"
          />
          <span>Search</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CheckIcon data-icon="inline-start" className="size-3.5" />
          <span>Mark complete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```

## 核取方塊與單選項目

切換型項目用 `DropdownMenuCheckboxItem` 與 `DropdownMenuRadioItem`。左側會顯示指示器，選取後保持開啟，方便一次切換多個項目。

```tsx
import { Button } from '@/components/ui/Button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu';
import { useState } from 'react';

export function DropdownMenuWithCheckboxItemsExample() {
  const [showStatusBar, setShowStatusBar] = useState(true);
  const [showActivityBar, setShowActivityBar] = useState(false);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button>View</Button>} />
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Appearance</DropdownMenuLabel>
          <DropdownMenuCheckboxItem
            checked={showStatusBar}
            onCheckedChange={setShowStatusBar}
          >
            Status bar
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem
            checked={showActivityBar}
            onCheckedChange={setShowActivityBar}
          >
            Activity bar
          </DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```

```tsx
import { Button } from '@/components/ui/Button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu';
import { useState } from 'react';

export function DropdownMenuWithRadioGroupExample() {
  const [position, setPosition] = useState('bottom');

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button>Panel position</Button>} />
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Position</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={position}
            onValueChange={setPosition}
          >
            <DropdownMenuRadioItem value="top">
              Top
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="right">
              Right
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="bottom">
              Bottom
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="left">
              Left
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```

## 子選單

把巢狀項目包在 `DropdownMenuSub` 裡，搭配 `DropdownMenuSubTrigger` 與 `DropdownMenuSubContent`。子選單預設在懸停與按右方向鍵時開啟。

```tsx
import { Button } from '@/components/ui/Button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu';

export function DropdownMenuWithSubmenuExample() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button>File</Button>} />
      <DropdownMenuContent>
        <DropdownMenuItem>New file</DropdownMenuItem>
        <DropdownMenuItem>Open…</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Open recent</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>project-a.tsx</DropdownMenuItem>
            <DropdownMenuItem>project-b.tsx</DropdownMenuItem>
            <DropdownMenuItem>notes.md</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Settings</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```

## SplitButton 配方

把 `<DropdownMenuTrigger />` 傳給 `SplitButton` 的 `splitRender`。只有箭頭會開啟選單，主要按鈕維持自己的動作。`align="end"` 讓選單和 SplitButton 的右緣對齊。

不要把整個 `SplitButton` 傳給 `DropdownMenuTrigger` 的 `render`。這樣主要按鈕也會開啟選單，選單也可能無法對齊觸發按鈕。

```tsx
import { SplitButton } from '@/components/ui/SplitButton';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu';
import { useState } from 'react';

export function DropdownMenuWithSplitButtonTriggerExample() {
  const [lastAction, setLastAction] = useState('Nothing saved yet');

  return (
    <div className="flex items-center gap-4">
      <DropdownMenu>
        <SplitButton
          onClick={() => setLastAction('Saved')}
          splitRender={<DropdownMenuTrigger />}
        >
          Save
        </SplitButton>
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            onClick={() => setLastAction('Saved as draft')}
          >
            Save as draft
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => setLastAction('Saved and published')}
          >
            Save and publish
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => setLastAction('Saved as template')}
          >
            Save as template
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <p className="text-body text-grayscale-opacity-700">
        {lastAction}
      </p>
    </div>
  );
}
```

SplitButton 的主題、尺寸與 props 請看 [SplitButton](/zh-tw/docs/components/split-button)。

## Props

### DropdownMenuContent

`DropdownMenuContent`（以及 `DropdownMenuSubContent`）是 Portal + Positioner + Popup 的組合。定位 props 會轉給 Positioner；popup 接受一般的 Base UI Menu Popup props。

| Prop                    | 型別                                                     | 預設值                                   | 說明                               |
| ----------------------- | ------------------------------------------------------ | ------------------------------------- | -------------------------------- |
| `align`                 | `'start' \| 'center' \| 'end'`                         | `'start'`                             | 相對錨點的對齊                          |
| `alignOffset`           | `number`                                               | -                                     | 沿對齊軸的偏移                          |
| `side`                  | `'top' \| 'right' \| 'bottom' \| 'left' \| …`          | `'bottom'` (`'right'` for SubContent) | 偏好出現在錨點的哪一側                      |
| `sideOffset`            | `number`                                               | `4`                                   | 與錨點的距離                           |
| `positionerClassName`   | `string`                                               | -                                     | Positioner wrapper 上的 class      |
| `className`             | `string`                                               | -                                     | popup 上的額外 class                 |
| `anchor`                | `RefObject \| Element \| …`                            | -                                     | 自訂定位錨點（預設是觸發器）                   |
| `arrowPadding`          | `number`                                               | `5`                                   | 箭頭與彈出層邊緣的最小距離                    |
| `collisionAvoidance`    | `{ side?, align?, fallbackAxisSide? }`                 | `{ fallbackAxisSide: 'none' }`        | 遇到碰撞時彈出層怎麼翻轉或位移                  |
| `collisionBoundary`     | `'clipping-ancestors' \| Element \| Element[] \| Rect` | `'clipping-ancestors'`                | 彈出層要留在裡面的範圍                      |
| `collisionPadding`      | `number \| { top?, right?, bottom?, left? }`           | `5`                                   | 與碰撞邊界保留的距離                       |
| `disableAnchorTracking` | `boolean`                                              | `false`                               | 不再跟著錨點的版面位移更新位置                  |
| `positionMethod`        | `'absolute' \| 'fixed'`                                | `'absolute'`                          | positioner 的 CSS `position`      |
| `sticky`                | `boolean`                                              | `false`                               | 錨點捲出畫面後，彈出層仍留在畫面內                |
| `portalContainer`       | `HTMLElement \| ShadowRoot \| RefObject \| null`       | -                                     | 自訂 portal 容器（預設 `document.body`） |
| `keepMounted`           | `boolean`                                              | `false`                               | 關閉時仍把彈出層留在 DOM                   |

若浮動面板需要套用特定容器內的 CSS，請用 `portalContainer` 指定該容器。預設情況下，面板會掛載到 `document.body`，因此容器內的樣式規則不會生效。若在對話框、全螢幕模式、Shadow DOM 或套用了 transform 的元素中遇到堆疊或裁切問題，也可以指定掛載位置。

使用子選單時，`DropdownMenuContent` 與 `DropdownMenuSubContent` 要傳**同一個**容器，主選單與巢狀選單才會共用一個 portal 環境。

### DropdownMenuItem

| Prop       | 型別                           | 預設值         | 說明                         |
| ---------- | ---------------------------- | ----------- | -------------------------- |
| `variant`  | `'default' \| 'destructive'` | `'default'` | `destructive` 以紅字顯示刪除等危險動作 |
| `disabled` | `boolean`                    | `false`     | 不可選取，文字變淡                  |
| `onClick`  | `(event) => void`            | -           | 選取項目時觸發                    |

危險項目放在最後，前面加 `DropdownMenuSeparator`。項目裡的圖示跟著文字一起變紅。

## 匯出

| 匯出                         | 說明                                                   |
| -------------------------- | ---------------------------------------------------- |
| `DropdownMenu`             | Root；管理開啟狀態                                          |
| `DropdownMenuTrigger`      | render prop 觸發器 slot，接受任何元素                          |
| `DropdownMenuContent`      | Portal + Positioner + Popup 的組合；支援 `portalContainer` |
| `DropdownMenuItem`         | 動作列；觸發 `onClick`，預設關閉選單                              |
| `DropdownMenuCheckboxItem` | 可切換的項目，內建指示器                                         |
| `DropdownMenuRadioGroup`   | 單選群組容器                                               |
| `DropdownMenuRadioItem`    | 互斥項目，內建指示器                                           |
| `DropdownMenuLabel`        | 群組內的區段標籤                                             |
| `DropdownMenuSeparator`    | 水平分隔線                                                |
| `DropdownMenuGroup`        | 相關項目的群組容器                                            |
| `DropdownMenuSub`          | 子選單 root                                             |
| `DropdownMenuSubTrigger`   | 子選單觸發列，內建朝右的 chevron 指示器                             |
| `DropdownMenuSubContent`   | 子選單內容組合；支援 `portalContainer`                         |
| `DropdownMenuPortal`       | Portal 目標（很少直接使用）                                    |
