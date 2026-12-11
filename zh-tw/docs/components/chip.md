# Chip

> 可切換的膠囊，用來做篩選、標籤與多選。

## 預覽

```tsx
import { Chip } from '@/components/ui/Chip';
import { useState } from 'react';

const categories = ['Hardware', 'Software', 'Network', 'Account'];

export function ChipExample() {
  const [selected, setSelected] = useState<string[]>(['Hardware']);

  return (
    <div
      role="group"
      aria-label="Ticket category filter"
      className="flex flex-wrap gap-2"
    >
      {categories.map((category) => (
        <Chip
          key={category}
          selected={selected.includes(category)}
          onChange={(next) =>
            setSelected((current) =>
              next
                ? [...current, category]
                : current.filter((item) => item !== category),
            )
          }
        >
          {category}
        </Chip>
      ))}
    </div>
  );
}
```

## 用法

`Chip` 是受控元件：把 `selected` 放在 state，並在 `onChange` 更新它；`onChange` 會收到下一個選取值。Chip 會依 `selected` 設定 `aria-pressed`。

Chip 用在列表上方，一組至少兩個篩選選項。外層用 `flex flex-wrap gap-2`，加上 `role="group"` 與寫出篩選名稱的 `aria-label`。只有一個開關選項時，改用 `Checkbox` 或 `Switch`。

## 加上圖示

把圖示傳給 `icon`，會顯示在文字前面。

```tsx
import { Chip } from '@/components/ui/Chip';
import { FlagIcon } from '@/components/icons/FlagIcon';
import { useState } from 'react';

export function ChipIconExample() {
  const [selected, setSelected] = useState(true);

  return (
    <Chip
      selected={selected}
      onChange={setSelected}
      icon={<FlagIcon className="size-3" />}
    >
      Urgent
    </Chip>
  );
}
```

## 狀態

```tsx
import { Chip } from '@/components/ui/Chip';
import { FlagIcon } from '@/components/icons/FlagIcon';

const states = [
  { label: 'Selected', selected: true },
  { label: 'Unselected', selected: false },
];

export function ChipStatesExample() {
  return (
    <div className="grid grid-cols-[auto_auto_auto] items-center justify-items-start gap-x-6 gap-y-3 text-body text-grayscale-opacity-700">
      {states.map(({ label, selected }) => (
        <div key={label} className="contents">
          <span>{label}</span>
          <Chip selected={selected}>Urgent</Chip>
          <Chip
            selected={selected}
            icon={<FlagIcon className="size-3" />}
          >
            Urgent
          </Chip>
        </div>
      ))}
    </div>
  );
}
```

`selected` 為 `true` 時，chip 以主色藍底與藍字渲染。為 `false` 時，以灰階樣式渲染。

## 多個 Chip（篩選群組）

預覽可以同時選多個 chip。要讓 chip 互斥，state 改成只存一個值：

```tsx
const filters = ['All', 'Active', 'Inactive', 'Pending'];
const [selected, setSelected] = useState('All');

<div
  role="group"
  aria-label="Status filter"
  className="flex flex-wrap gap-2"
>
  {filters.map((filter) => (
    <Chip
      key={filter}
      selected={selected === filter}
      onChange={() => setSelected(filter)}
    >
      {filter}
    </Chip>
  ))}
</div>;
```

## 屬性

| Prop        | Type                          | Default | 說明             |
| ----------- | ----------------------------- | ------- | -------------- |
| `children`  | `ReactNode`                   | —       | Chip 標籤內容      |
| `selected`  | `boolean`                     | —       | **必填。** 控制選取狀態 |
| `onChange`  | `(selected: boolean) => void` | —       | 點擊時以下一個選取值呼叫   |
| `icon`      | `ReactNode`                   | —       | 渲染在標籤左側的選用圖示   |
| `className` | `string`                      | —       | 額外的 CSS class  |

其他 `<button>` props（例如 `aria-*`、`id`、`style`、`onClick`、`ref`）會傳給按鈕。
