# DropdownMenu

> An action menu where each item fires a callback. Use this when items invoke actions rather than bind to a form value.

## Preview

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

## Usage

`DropdownMenu` is a thin styled wrapper around Base UI Menu. Use it for commands, not value picking. The trigger is render-prop based and trigger-agnostic — pass any element (a button, an icon-only button, anything) via `render`. For a `SplitButton`, see the [SplitButton recipe](#splitbutton-recipe).

Group related items in `DropdownMenuGroup` with a `DropdownMenuLabel`, and divide groups with `DropdownMenuSeparator`. Set `disabled` on an item that can't run right now.

A trigger that only opens the menu is a Default button with an `AngleDownIcon` after the label (`data-icon="inline-end"`). The preview uses `Button` and `AngleDownIcon`; add `button` and `icon-angle-down` from the registry as well.

## When to Use

| Need                                             | Use                   |
| ------------------------------------------------ | --------------------- |
| **Action menu** where each item fires a callback | **`DropdownMenu`**    |
| Flat value picker                                | `Select`              |
| Searchable value picker or tag picker            | `Combobox`            |
| Hierarchical path picker                         | `Command` + `Popover` |
| Floating panel with arbitrary content            | `Popover`             |

The key distinction: `DropdownMenu` items are **commands** (each triggers a side effect), not values. There is no value binding, no selected state on regular items, and selecting an item closes the menu by default.

Do not wrap `Select`, `Combobox`, or a custom `Command` picker inside `DropdownMenu` just to get a different trigger. Use the picker primitive directly and customize its own trigger.

## With Icons

Put an icon before the label with `data-icon="inline-start"`.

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

## Checkbox and Radio Items

For toggle-style entries, use `DropdownMenuCheckboxItem` and `DropdownMenuRadioItem`. These render an indicator on the left and stay open after selection so users can flip multiple toggles.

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

## Submenus

Wrap nested items in `DropdownMenuSub` with a `DropdownMenuSubTrigger` and `DropdownMenuSubContent`. Submenus open on hover and right arrow key by default.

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

## SplitButton Recipe

Pass `<DropdownMenuTrigger />` to `SplitButton`'s `splitRender`. Only the chevron opens the menu; the main button keeps its own action. `align="end"` lines the menu up with the right edge of the SplitButton.

Do not pass the whole `SplitButton` to `DropdownMenuTrigger`'s `render`. The main button would also open the menu, and the menu would lose its position.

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

See [SplitButton](/docs/components/split-button) for its themes, sizes, and props.

## Props

### DropdownMenuContent

`DropdownMenuContent` (and `DropdownMenuSubContent`) is a composite of Portal + Positioner + Popup. Positioning props are forwarded to the Positioner; the popup accepts the usual Base UI Menu Popup props.

| Prop                    | Type                                                   | Default                               | Description                                           |
| ----------------------- | ------------------------------------------------------ | ------------------------------------- | ----------------------------------------------------- |
| `align`                 | `'start' \| 'center' \| 'end'`                         | `'start'`                             | Alignment relative to the anchor                      |
| `alignOffset`           | `number`                                               | -                                     | Offset along the alignment axis                       |
| `side`                  | `'top' \| 'right' \| 'bottom' \| 'left' \| …`          | `'bottom'` (`'right'` for SubContent) | Preferred side of the anchor                          |
| `sideOffset`            | `number`                                               | `4`                                   | Distance from the anchor                              |
| `positionerClassName`   | `string`                                               | -                                     | Classes on the Positioner wrapper                     |
| `className`             | `string`                                               | -                                     | Additional classes on the popup                       |
| `anchor`                | `RefObject \| Element \| …`                            | -                                     | Custom positioning anchor (defaults to the trigger)   |
| `arrowPadding`          | `number`                                               | `5`                                   | Minimum space between the arrow and the popup's edges |
| `collisionAvoidance`    | `{ side?, align?, fallbackAxisSide? }`                 | `{ fallbackAxisSide: 'none' }`        | How the popup flips or shifts to avoid collisions     |
| `collisionBoundary`     | `'clipping-ancestors' \| Element \| Element[] \| Rect` | `'clipping-ancestors'`                | Area the popup is kept inside                         |
| `collisionPadding`      | `number \| { top?, right?, bottom?, left? }`           | `5`                                   | Space kept from the edge of the collision boundary    |
| `disableAnchorTracking` | `boolean`                                              | `false`                               | Stop following layout shifts of the anchor            |
| `positionMethod`        | `'absolute' \| 'fixed'`                                | `'absolute'`                          | CSS `position` of the positioner                      |
| `sticky`                | `boolean`                                              | `false`                               | Keep the popup in view after the anchor scrolls out   |
| `portalContainer`       | `HTMLElement \| ShadowRoot \| RefObject \| null`       | -                                     | Custom portal container (defaults to `document.body`) |
| `keepMounted`           | `boolean`                                              | `false`                               | Keep the popup in the DOM while closed                |

Use `portalContainer` when the menu must stay inside a CSS-scoped root — styles under a scope selector do not apply if the popup is portaled to `document.body`. It is also useful when body portaling breaks stacking or clipping (Dialog, transform, fullscreen, Shadow DOM).

When using submenus, pass the **same** container to both `DropdownMenuContent` and `DropdownMenuSubContent` so main and nested menus share one portal environment.

### DropdownMenuItem

| Prop       | Type                         | Default     | Description                                                              |
| ---------- | ---------------------------- | ----------- | ------------------------------------------------------------------------ |
| `variant`  | `'default' \| 'destructive'` | `'default'` | `destructive` shows the item in red for dangerous actions such as Delete |
| `disabled` | `boolean`                    | `false`     | Prevents selection and dims the item                                     |
| `onClick`  | `(event) => void`            | -           | Fires when the item is selected                                          |

Put destructive items last, after a `DropdownMenuSeparator`. An inline icon inherits the red text color.

## Exports

| Export                     | Description                                                          |
| -------------------------- | -------------------------------------------------------------------- |
| `DropdownMenu`             | Root; manages open state                                             |
| `DropdownMenuTrigger`      | Render-prop trigger slot — accepts any element                       |
| `DropdownMenuContent`      | Composite of Portal + Positioner + Popup; supports `portalContainer` |
| `DropdownMenuItem`         | Action row; fires `onClick`, closes menu by default                  |
| `DropdownMenuCheckboxItem` | Toggleable item with built-in indicator                              |
| `DropdownMenuRadioGroup`   | Radio group container                                                |
| `DropdownMenuRadioItem`    | Mutually exclusive item with built-in indicator                      |
| `DropdownMenuLabel`        | Section label inside a group                                         |
| `DropdownMenuSeparator`    | Horizontal divider                                                   |
| `DropdownMenuGroup`        | Group container for related items                                    |
| `DropdownMenuSub`          | Submenu root                                                         |
| `DropdownMenuSubTrigger`   | Submenu trigger row with built-in angle-right indicator              |
| `DropdownMenuSubContent`   | Submenu content composite; supports `portalContainer`                |
| `DropdownMenuPortal`       | Portal target (rarely used directly)                                 |
