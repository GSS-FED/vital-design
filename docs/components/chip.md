# Chip

> A toggleable pill component for filters, tags, and multi-select options.

## Preview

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

## Usage

`Chip` is controlled: keep `selected` in state and update it from `onChange`, which receives the next selected value. The chip sets `aria-pressed` from `selected`.

Use chips as a group of at least two filter options above a list. Wrap them in `flex flex-wrap gap-2` with `role="group"` and an `aria-label` that names the filter. For a single on/off option, use `Checkbox` or `Switch` instead.

## With Icon

Pass an icon to `icon` to render it before the label.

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

## States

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

When `selected` is `true`, the chip renders with a primary blue background and text. When `false`, it renders with a grayscale style.

## Multiple Chips (Filter Group)

The preview lets users select several chips. To make the chips mutually exclusive, keep a single value in state instead:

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

## Props

| Prop        | Type                          | Default | Description                                     |
| ----------- | ----------------------------- | ------- | ----------------------------------------------- |
| `children`  | `ReactNode`                   | —       | Chip label content                              |
| `selected`  | `boolean`                     | —       | **Required.** Controls the selected state       |
| `onChange`  | `(selected: boolean) => void` | —       | Called with the next selected value on click    |
| `icon`      | `ReactNode`                   | —       | Optional icon rendered to the left of the label |
| `className` | `string`                      | —       | Additional CSS classes                          |

Other `<button>` props, such as `aria-*`, `id`, `style`, `onClick` and `ref`, are passed to the button.
