# Changelog

> Changes to the Vittal Design registry that affect how you install or use it.

This page tracks the **registry-backed** design system on vittal.design: components, blocks, icons, and tokens. It does not track the legacy `@fed/vital-design` npm package.

That package is built from `src/` and stays available for existing apps. New work ships through the registry. If you still import from the package, see the [Migration Guide](/docs/getting-started/migration-guide).

Entries are grouped by the month they shipped, newest first. We only record changes that affect how you install or use the registry — new components, breaking usage, tokens, and install steps. Documentation-only updates, such as new examples, are not listed.

## December 2026

### 'Editable: IME input, updates while editing, event handlers'

- **`Editable`:** Enter and Escape pressed while an input method is composing (for example Chinese or Japanese) no longer commit or cancel.
- **`Editable`:** leaving a field without typing no longer calls `onCommit`, and an untouched field now follows `value` when it changes during editing.
- **`EditableDisplay` / `EditableInput` / `EditableTextarea`:** passing `onClick` or `onBlur` no longer replaces entering edit mode or committing; both run.
- **`EditableDisplay` / `EditableInput` / `EditableTextarea`:** the internal action runs first, then your handler, so calling `preventDefault()` in your handler does not cancel editing or committing.
- Reinstall `@vital-design/editable` to get the fix.

### vd-doctor reports more edits to installed files

`vd-files-drift` now reports changes such as replacing `||` with `|`, changing `f(a, b)` to `f(a)(b)`, or reversing the words in a label. Review these files with `node scripts/vd-doctor.mjs --verbose` before upgrading.

### vd-doctor counts more imports of renamed icons

`vd-doctor` now recognizes double-quoted imports, relative paths, re-exports, and dynamic imports with literal paths. If the scan finds no direct imports, it asks you to check for references manually before deleting the old icon.

### 'migrate-to-vital-design: plain HTML and Razor'

Reinstall `@vital-design/migrate-to-vital-design` to get the experimental CSS guide for non-React hosts. You can also [read the guide directly](https://git.gss.com.tw/FED/vital-design/-/blob/main/skills/migrate-to-vital-design/references/plain-html.md) without installing registry components.

### 'migrate-to-vital-design: compare with a design reference'

- **`@vital-design/migrate-to-vital-design`:** adds `references/design-reference.md`, steps for comparing a screen with a design screenshot or working example under the same viewport, data, shell, and interaction state. It can be followed without installing VD components. Reinstall the item to get it.

### vd-doctor checks the Node.js version

If Node.js falls outside the Vite preset range `^20.19.0 || >=22.12.0`, `vd-doctor` reports an error and exits with code 1 when the project directly depends on a version of Vite or `@vitejs/plugin-react` that requires this range. Otherwise, the version check only warns and does not fail CI.

### Cloud 05 header actions match the sidebar hover colors

In Cloud 05 (`@vital-design/sidebar-cloud-05`), hovering Search or Notifications now uses the sidebar navigation’s hover colors in light and dark mode: a `grayscale-opacity-200` background and a solid `grayscale-700` icon. Update the Cloud 05 block from the registry to get the fix.

### Keyboard controls for TimePicker

Use Tab to move between hours, minutes, and seconds. Arrow Up selects the previous value and Arrow Down selects the next, respecting each column’s step. Home and End select the first and last values.

### Accessible names for form controls

`AutocompleteTrigger` and `AutocompleteClear` now supply English accessible names only for their default icons. `TimePicker` columns also have default English names. Select examples now show visible labels. Slider examples add accessible names to thumbs without visible labels. `SelectFieldLabel`, `SliderLabel`, and outer Base UI field labels keep their native associations without generic fallbacks. Use explicit ARIA props when no visible label is possible. `TimePicker` adds optional `labels`, while slider range names and value text remain customisable through `getAriaLabel` and `getAriaValueText`.

### Fixed Cloud sidebar menu hover backgrounds

`SidebarMenuButton` now applies the menu-open background when the menu expands. A tooltip by itself keeps the button’s hover background, even when the same button also opens a menu. Cloud sidebar blocks 01–06 keep their translucent grayscale hover and menu-open backgrounds, while existing active-item and user-menu primary states remain unchanged.

### Cloud sidebars share one frame; menu buttons get appearance="cloud"

`SidebarMenuButton` and `SidebarMenuSubButton` take `appearance="cloud"`, the cloud sidebar menu look that each cloud block used to copy as a long `className`. Both write `data-appearance`.

`sidebar-cloud-01` to `-06` now also install `src/blocks/sidebar-cloud/cloud-sidebar.tsx`, which holds the parts they share: the frosted frame, the header and footer shells, the collapse tab, and the menu item with the edge rail. Each `app-sidebar.tsx` keeps only its brand, nav, and sample data. The rendered sidebars are unchanged. Install `sidebar` and the cloud block again to get both; an older `app-sidebar.tsx` keeps working as it is.

### SidebarTrigger gets appearance="floating"

`SidebarTrigger` has a new `appearance` prop. `appearance="floating"` is the dark tab that sticks out of the sidebar's edge, which the six cloud sidebar blocks (`sidebar-cloud-01` to `sidebar-cloud-06`) used to build with their own `className` overrides. The blocks now use the prop, and the tab looks the same as before.

The default is `appearance="default"`, so existing triggers do not change. The value is also written to `data-appearance`. Install `sidebar` again to get the prop; install a cloud sidebar block again to get the shorter block code.

### SidebarIcon shows its three lines again

`SidebarIcon` (`@vital-design/icon-sidebar`) had lost the three short lines on its left side since the 2026-11-20 icon update: they were drawn white on top of the filled panel, and the single-colour icon build turned them into the same colour as the panel. They are now cut out of the filled panel, so they show in any `text-*` colour, as in the design and in the icon before 2026-11-20.

The shape and size of the icon are unchanged, and `strokeWidth` still changes the outline. Install `icon-sidebar` again to get the fix.

### Design lint checks hardcoded colors and default font sizes

#### Design lint

- Re-install `@vital-design/vital-design-lint`. The policy now also catches `bg-white` and `text-black`, colors and gradients written as arbitrary values (`text-[#232332]`), and Tailwind's default font sizes (`text-sm`). These are warnings for now, so CI keeps passing; each one names the token to use. A later release makes them errors, so fix them before then.
- The install adds `vital-design.lint.mjs` next to `vital-design.lint.json`. Keep both; the policy loads the new rules from it.
- Projects that copied `check-ui.mjs` from vittal-design-rules can remove it: the lint now checks the same classes. Colors in `style` and in plain JS values are no longer checked.

### vd-doctor checks the project setup

#### Registry

- New item `@vital-design/vd-doctor` installs `scripts/vd-doctor.mjs`. Run `node scripts/vd-doctor.mjs` to check the registry URL, theme tokens, fonts, design lint and CI, dependency versions, renamed icons, workarounds newer components made unnecessary, and installed files that differ from the registry. It needs no dependencies and exits with 1 on an error. See [vd-doctor](/docs/getting-started/vd-doctor).
- The `vital-design-base` and `vital-design-app` presets now install it.

### SquareArrowOutUpRightIcon deprecated

`SquareArrowOutUpRightIcon` is deprecated. Use `ArrowUpRightFromSquareIcon` (`@vital-design/icon-arrow-up-right-from-square`) to match the design list. The old name and registry item still work but are deprecated; `SquareArrowOutUpRightIcon` re-exports `ArrowUpRightFromSquareIcon`. Switch to the new name. The alias now uses the design artwork, so the glyph differs slightly from the temporary figure. Use `ArrowUpRightFromSquareSolidIcon` when you need the Solid weight.

### Data Table no longer draws over fixed headers and menus

#### Blocks

- **Data Table:** the table's scroll container now creates its own stacking context (`isolate`). Before, the sticky header, group rows, add row, and column resize handles (`z-10` to `z-30`) were compared with elements outside the table, so they could draw on top of a fixed header or an open menu on the page, for example the docs site's "On this page" menu below 1280px. Sticky positioning inside the table is unchanged. Re-run `shadcn add` for the Data Table block to pick it up; nothing else to change.

### SidebarMenuButton variant props no longer accept null

#### Components

- **SidebarMenuButton:** `variant` and `size` are the same optional strings as the other components (`default`, `outline`, `sm`, `lg`). They no longer accept `null`. Pass the variant or leave it unset.

### Hook modules are Client Components

#### Components

- Re-install `Button`, `Breadcrumb`, `Item`, `ButtonGroup`, `PasswordInput`, `SearchBar`, `Sheet`, `Slider`, `Toast`, the data table block, `useIsMobile`, and `useDebounceValue`. Each file that calls a hook now starts with `'use client'`, so a Next.js server component can import it. Before, that import failed at build.

### Resolved data attributes keep the prop value

#### Components

- A `data-*` attribute that mirrors a prop (`data-variant`, `data-size`, `data-orientation`, `data-side`, and the same kind of attribute on Tabs, Field, Toolbar, Input, Sheet, Toast, Calendar, and the other parts that write one) now keeps the value resolved from that prop. Passing the attribute as well no longer replaces it. Set `variant` or `size` to change it. A passed `data-slot` still wins, so a trigger can mark a button with its own slot.

### Vittal Design skills for agents

#### Installation

- **`@vital-design/vital-design-skills`:** two agent skills installed into `.agents/skills/`: `use-vital-design` (start a project, install and compose components) and `upgrade-vital-design` (bring installed VD files up to the registry). The `vital-design-base` and `vital-design-app` presets install them; existing projects can `shadcn add` them on their own.
- **`@vital-design/migrate-to-vital-design`:** a skill that moves an existing app (Bootstrap, another UI library, the legacy `@fed/vital-design` package, or its own components) onto VD in L1, L2, and L3 steps. New projects do not need it, so the preset does not install it; `use-vital-design` asks before installing it when it finds such an app. Design rules such as layouts, button hierarchy, and copy are not here; they come from the vittal-design-rules skill.

### React Starter

#### Starters

- **React Starter (`@vital-design/starter-react`):** a starting point that follows the vittal-design-rules layouts, moved here from that repo's `starter/`. It has the shell, list, detail, create, settings, and error pages, plus product components such as PageHeader, StatusTag, and EmptyState. Start a project with it in one command through the new `vital-design-app` preset (`vital-design-base` plus the starter); Vittal Design components come from the registry instead of a separate copy. See [React Starter](/docs/getting-started/starter-react).

### Start a new project with vital-design-base

#### Installation

- **New projects:** `vital-design-base` works as a `shadcn init` preset, so one command creates a Vite project with Vittal Design set up: `npx shadcn@latest init --template vite --name my-app --preset https://vittal.design/r/vital-design-base.json`. It declares the `@vital-design` registry in `components.json` for you. See [Installation](/docs/getting-started/installation).
- **What `vital-design-base` adds:** the design lint policy `vital-design.lint.json` (with `@shadcn/lint` and `oxlint`) and an `.oxlintrc.json` that turns it on; the Roboto and Noto Sans TC variable fonts (new `@vital-design/font-roboto` and `@vital-design/font-noto-sans-tc`, which you can also install on their own); `@base-ui/react`, `class-variance-authority`, and `@import "tw-animate-css"` in the global CSS. It does not add shadcn's default theme, lucide, or `shadcn/tailwind.css`.

#### Tokens

- **`--font-sans`:** now starts with `'Roboto Variable'` and `'Noto Sans TC Variable'`, keeping `Roboto` and `'Noto Sans TC'` as fallbacks. Projects that already load the static Roboto look the same; reinstall `@vital-design/vital-theme` to get the new stack.

### Dialog close label and required Select labels

#### Components

- **Dialog:** new `closeLabel` on `DialogPopup` sets the accessible name of the ✕, such as `closeLabel="關閉"`. It defaults to `"Close"`, like `SheetContent`.
- **Select:** `SelectFieldLabel` accepts `required` and shows the same required dot as `FieldLabel`. In a `horizontal` or wide `responsive` `Field`, it now gets the same 100px label column as `FieldLabel`, so a required or horizontal Select no longer needs `FieldLabel htmlFor`, whose click opens the list.

### DialogContent, AlertDialogContent, and design props as data attributes

Nothing you already use changes; these are additions. Re-install the components to get them.

#### Components

- **Dialog:** new `DialogContent` renders the portal, backdrop, viewport, and popup in one part, like shadcn's `DialogContent`. It takes the same props as `DialogPopup` (`size`, `showCloseButton`, …) and its popup has `data-slot="dialog-content"`. `DialogPopup` and the separate parts still work; use them when one part needs its own props, such as `container` on `DialogPortal`.
- **AlertDialog:** new `AlertDialogContent`, the same shorthand, with `data-slot="alert-dialog-content"`. `AlertDialogPopup` still works.
- **Design props in the DOM:** these parts now write their design props as `data-*` attributes, so CSS and tests can select them:

  - `Button` and `LinkButton`: `data-theme`, next to the existing `data-variant` and `data-size`. A passed `data-slot` is kept, so a trigger can still mark the button with its own slot.
  - `DialogPopup` and `DialogContent`: `data-size`.
  - `Tag`: `data-variant` (from `colorVariant`), `data-color`, and `data-selected` when selected.
  - `Chip`: `data-selected` when selected; `data-state` stays.
  - `Breadcrumb` and `BreadcrumbList`: `data-size`. Set `size` on one of them. `Breadcrumb`'s `size` is the nav's `data-size`, and the list's type follows the nav. A `size` on `BreadcrumbList` is copied onto the nav when the list is a direct child or nested only in a fragment. When another component wraps the list and the nav has no `size`, the nav leaves `data-size` unset instead of writing `sm`. If both sizes are set and they differ, the nav's size controls the type.

  Values are the resolved ones, defaults included (`data-theme="primary"`, `data-size="medium"`). A passed `data-theme` or `data-size` does not override that resolved value. `data-selected` is present only on selected items, so select it with `[data-selected]`.

## November 2026

### Fixed the cloud sidebar image, ButtonGroup corners, and Select labels; more defaults follow the design

#### Fixes

- **Cloud sidebars:** `sidebar-cloud-01` to `-06` used to install a corrupted frost photo. They now install it as `src/lib/cloud-image.ts`, a data URI the sidebar imports, so it shows with no network access or image import setup. You can delete the old `src/public/images/cloud.jpg`.
- **ButtonGroup:** the first and last buttons keep their rounded corners while a menu or popover opened from one of them is open.
- **AvatarGroup:** `lg` and `xl` avatars now overlap by 12px as intended; a selector bug kept every size at 8px.
- **Select:** new `SelectFieldLabel`, placed inside `Select`, names the trigger; clicking it focuses the trigger without opening the list. Use it instead of `FieldLabel htmlFor`, whose click opens the list.

#### Components

- **Card:** uses the lighter `shadow-base` for cards on a page (was `shadow-emphasis`). Add `className="shadow-emphasis"` to a Card shown inside a popup; the Data Table column picker already does.
- **Sheet:** uses `shadow-emphasis` instead of `shadow-top-level`, which stays for Dialog.
- **Breadcrumb:** text uses the translucent grays: links, separators, and the ellipsis `grayscale-opacity-500`, the current page `grayscale-opacity-900`.
- **Chip:** 12px padding on the icon side (was 14px), and the text no longer wraps.
- **Tag:** the default gray tint has 85% text (`grayscale-opacity-800`, was 70%).
- **Button, SplitButton:** `lg` no longer moves up on hover; hover only changes color.
- **Popups:** Select, DropdownMenu, Popover, Tooltip, Combobox, and Autocomplete open in 100ms with ease-out and close in 75ms with ease-in.
- **DropdownMenu:** items have 10px top and bottom padding, so rows are 40px tall. New `<DropdownMenuItem variant="destructive">` shows a dangerous action such as Delete in red, icon included. Installing `dropdown-menu` now also installs `class-variance-authority`.
- **Field:** checkbox group options are 16px apart (was 12px), like radio groups. A bare `data-disabled` or `data-invalid` now counts like `"true"`; `"false"` still counts as off. `Label` follows the same rule inside a disabled group.
- **Avatar:** new `size="2xs"` (20px, 10px initials) for people shown inside inputs and person pickers.

### Chip announces its selected state

#### Components

- **Chip:** now sets `aria-pressed` from `selected`, so screen readers announce whether a chip is on or off. It also passes other `<button>` props, such as `aria-*`, `id`, `onClick` and `ref`, to the button; before, they were dropped. Wrap a set of chips in an element with `role="group"` and an `aria-label` that names the filter.

### Dialog, Toast, AlertDialog, Tooltip, Radio Group, and Field follow the design

These defaults now match the design, so you no longer pass them each time. Each one can still be overridden.

#### Components

- **Toast:** toasts appear at the top center instead of the bottom right (`position="top-center"`), where the design puts result feedback; pass `position` to keep another corner, or `className="top-[68px]"` to sit below a 60px page header. They close after 4 seconds instead of 5; toasts with `actionProps` stay 6 seconds; `error` toasts stay open until closed. A `timeout` on the toast or on `ToastProvider` still wins.
- **Toast status icon:** success, warning, error, and info toasts show their status icon (`circle-check-solid`, `circle-exclamation-solid`, `circle-xmark-solid`, `circle-info-solid`) without `data.icon`. `data.icon` still replaces it; pass `data.icon: null` to show no icon. Installing `toast` now also installs these four icons.
- **Dialog (breaking):** the dialog follows the design instead of the blue gradient header.
  - The header is white with a dark 16/24 title and a bottom border; the footer is white at 60% with a blur; the backdrop is 25% gray with a blur.
  - `DialogPopup` now renders the ✕ itself in the header's top-right corner, last in the DOM, so opening a dialog focuses its first field instead of the ✕. **Remove the `<DialogClose />` icon from your `DialogHeader`**, or you get two. You can also remove `initialFocus` where it only pointed at the first field. Pass `showCloseButton={false}` to hide the ✕.
  - Sizes: `medium` is 600px (was 480px), `large` is 800px (was 640px), and a new `max` is 1200px; `small` stays 360px. The dialog keeps 40px from the left, right, and top of the window and 60px from the bottom (was 16px).
  - `DialogClose` with text and no `render` is now dark text; it used to be white and was invisible in the footer.
- **AlertDialog:** opens at the top center of the screen instead of the middle, as the design places confirmations, and uses the `shadow-top-level` shadow and the blurred 25% backdrop like Dialog. Use the viewport's `className`, such as `pt-17`, to sit below a fixed page header.
- **Tooltip:** keeps 16px from the viewport edge (`collisionPadding`, was 5).
- **Popover:** `PopoverArrow` now draws a triangle pointing at the trigger; before, it rendered nothing visible. Place it inside `PopoverContent` and pass `sideOffset={8}` to leave room for it. `PopoverContent` still has no arrow by default.
- **Radio Group:** 16px between options (was 8). A disabled, selected radio now shows the primary fill at 40% like Checkbox; it used to render as a white dot on gray.
- **Field:** in `horizontal` and wide `responsive` layouts, a `FieldLabel` placed before its control is 100px wide, so labels line up. You can remove `w-[100px]` and `min-w-[100px]` from such labels. A label after a checkbox, radio, or switch is unchanged.

### Added the type scale and app-canvas to the theme

#### Tokens

- **Type scale:** `vital-theme` now includes the six Figma text styles as Tailwind font sizes, each with its line height: `text-h1` (24/32), `text-h2` (20/32), `text-h3` (16/24), `text-body` (14/20), `text-caption-1` (13/20), and `text-caption-2` (12/16). Set the weight separately: `font-bold` for `text-h1`, otherwise `font-medium` or `font-normal`. See [Typography](/docs/design-tokens/typography).
- **`app-canvas`:** a new color, `#F5F7FA`, for the gray page area behind cards (`bg-app-canvas`). It has no dark value yet, so it stays light under `.dark`.

#### Utils

- **`cn()`:** now treats `text-h1` … `text-caption-2` as font sizes. Before, it read them as text colors, so `cn('text-body', 'text-grayscale-opacity-700')` dropped `text-body`.

If your project defined these tokens itself, reinstall `vital-theme` and `utils`, then remove your own `--text-h1` … `--text-caption-2` and `--app-canvas` definitions and the `font-size` group you added to `cn` in `utils.ts`. The values are the same, so pages do not change.

### Fixed Avatar initials for CJK names and toasts behind sheets

#### Components

- **Avatar:** a `name` in Chinese, Japanese, or Korean now shows only its first character, such as 小 for 小明 王. It used to take the first character of each word, so 小明 王 became 小王 and wrapped inside the circle. Latin names still show two letters, such as WL for Wendy Lee. A `name` that is only spaces now shows the default icon instead of an empty circle. If you passed `fallback` to work around this, you can remove it.
- **Toast:** toasts now sit above Sheet, Dialog, Popover, and other overlays (`z-10000`). They shared `z-9999`, so a toast added while a sheet was open was hidden behind the sheet. If you raised the toast layer yourself, such as with a `[data-slot=toast-viewport]` rule, you can remove it.

### Fixed installs of Data Table and Input

#### Components

- **Input:** now installs `class-variance-authority`, which it imports. A new project that had not installed it failed to build after adding `input`, `editable` or `table-pagination`. Split Button now lists it too.
- **Resizable, Command:** now install `react-resizable-panels@^4.14.5` and `cmdk@^1.1.1` instead of whichever versions are latest, so a later major version cannot break a new install. Reinstalling them upgrades older versions, such as `react-resizable-panels` 3 to 4.

#### Blocks

- **Data Table:** now installs `@tanstack/react-table@^8.21.3`. Without a version range, a new project got version 9, which the block does not support. Reinstalling `data-table` in a project that uses version 9 moves it back to 8; check your own tables first.

### Data Table shows the row you just added

Adding a row while searching looked like it did nothing: the search filtered the new row out. Now 新增 clears the search and opens the group the row lands in, so the new row shows right away, ready to edit.

```bash
npx shadcn@latest add @vital-design/data-table
```

If you changed your copy, bring over the changes in `data-table.tsx` (`addRow`) and `group-tree.ts` (`groupIdsOf`).

See [Data Table](/docs/blocks/data-table).

### Calendar requires react-day-picker 10

#### Components

- **Calendar:** now installs `react-day-picker@^10.0.2` instead of whichever version is latest, and no longer fails type checking on version 10 (`'table' does not exist in type 'Partial<ClassNames>'`). The removed `table` class name had no effect, so the calendar looks the same.

  Reinstall `calendar` to pick this up. If your project uses `react-day-picker` 9, this upgrades it to 10, which removed deprecated props such as `fromYear` and `toYear`; check the [upgrade guide](https://daypicker.dev/upgrading) if you pass react-day-picker props through `Calendar` or use the package elsewhere.

  `calendar` no longer adds `date-fns` to your project, because the component does not import it. If your own code imports `date-fns`, as the date picker example does, install it yourself.

### Single focus ring on Button, dark native controls

Reinstall the theme and the buttons:

```bash
npx shadcn@latest add @vital-design/vital-theme @vital-design/button @vital-design/split-button
```

- **Button, LinkButton:** keyboard focus shows only the Vittal Design focus ring. The browser outline that used to appear with it is gone. In forced-colors mode (such as Windows High Contrast), where shadows are not drawn, the outline still appears.
- **SplitButton:** looks the same as before. Reinstall it together with `button`; an older copy has no visible focus with the new Button.
- **Theme:** `.dark` sets `color-scheme: dark`, so native checkboxes, selects, date pickers, scrollbars, and browser focus outlines render dark.

### Alert Dialog

#### Components

- **Alert Dialog (new):** a modal confirmation for actions the user must answer before continuing, such as deleting something. It is built on Base UI Alert Dialog, so it has `role="alertdialog"` and doesn't close on an outside click. It composes like `Dialog` (trigger, portal, backdrop, viewport, popup), with `AlertDialogBody`, `AlertDialogMedia` for a status icon, `AlertDialogHeader`, `AlertDialogTitle`, `AlertDialogDescription`, `AlertDialogFooter`, and `AlertDialogClose`. `AlertDialogPortal` takes `container` to render inside another node. Install it with `@vital-design/alert-dialog`.

### Sidebar props for embedded and multiple sidebars

#### Components

- **Sidebar:** new optional props for sidebars that live inside another app's page or share a page with a second sidebar:

  - `SidebarProvider` `cookieName` writes the open state under another cookie name; `cookieName={null}` writes no cookie.
  - `SidebarProvider` `isMobile` replaces the built-in `768px` check. `isMobile={false}` never switches to the mobile Sheet.
  - `SidebarTrigger` takes `children` to replace its icon and `render` to use another element, such as `render={<Button variant="ghost" size="icon-md" />}`. A rendered element keeps its own look. Calling `event.preventDefault()` in `onClick` stops the toggle.
  - `Sidebar` takes `render` to change its root element, such as `<aside />` or `<nav />`. It is ignored on mobile, where the panel is a Sheet.
  - `SidebarMenuButton` no longer throws outside a `SidebarProvider`; it renders as expanded, without its tooltip.

  Leaving the new props out keeps the current behavior. Reinstall `sidebar` to pick this up.

### Status, file, and arrow icons from the design list

New icon items, all drawn by the design team in the 20×20 frame:

- Status: `icon-circle-check`, `icon-circle-check-solid`, `icon-circle-xmark`, `icon-circle-xmark-solid`, `icon-circle-info`, `icon-circle-info-solid`, `icon-circle-exclamation-solid`, `icon-circle-minus-solid`, `icon-circle-question`, `icon-exclamation-solid`, `icon-circle-dashed`, `icon-circle-dot`.
- Files and arrows: `icon-file-lines`, `icon-file-arrow-up-solid`, `icon-arrow-right-long`, `icon-arrow-up-right-from-square`, `icon-arrow-up-right-from-square-solid`.
- Other: `icon-clock-solid`, `icon-ellipsis-vertical`, `icon-grip-dots-vertical`.

`InfoIcon` is renamed `CircleInfoIcon` (`@vital-design/icon-circle-info`) to match the design list, and now uses the design artwork. The old name and registry item still work but are deprecated; `InfoIcon` re-exports `CircleInfoIcon`. Switch to the new name.

Updated artwork:

- `ClockIcon` uses the redrawn design artwork; the hand is redrawn.
- `ClearIcon` uses the redrawn design artwork; the circle is centred in the frame (it sat 0.25px high) and the × is larger.
- `CalendarDaysIcon` is about 0.25px larger on each side, matching the design file.
- `CircleUserIcon`, `SidebarIcon`, and `ThumbtackSolidIcon` look the same but are now drawn with strokes, so the `strokeWidth` prop changes their line weight like the other icons.

Component changes:

- `data-table`: the drag handle in the column-visibility popover is now a 20px `GripDotsVerticalIcon` instead of six drawn dots.
- `sidebar-cloud-04`: the Support item uses `CircleInfoIcon`, and the external-link mark uses `ArrowUpRightFromSquareIcon`.

**Temporary artwork.** These icons still use placeholder artwork until the design team confirms the final version. Only the SVG will change:

- Font Awesome Pro in the design file, so the previous Vittal artwork is used instead: `MagnifyingGlassIcon`, `PlusIcon`, `SpinnerIcon`, `ShieldCheckIcon`, `SquareArrowOutUpRightIcon`.
- Font Awesome Free shapes not yet redrawn: `FlagIcon`, `UserIcon`.
- Not in the design file yet: `PanelLeftIcon`.
- Drawn by design but not yet confirmed: `XmarkIcon`, `EyeIcon`.

### Tree Select

- **[Tree Select](/docs/blocks/tree-select):** a new block for searchable hierarchical path pickers, built from `Command` and `Popover`. Pass a flat item list; selecting a leaf returns its value and the path from the top level. It replaces the Hierarchical Picker example that was on the Command page.

```bash
npx shadcn@latest add @vital-design/tree-select
```

### Portal container and positioning props on popup content

#### Components

- **Tooltip, Select, Combobox, Autocomplete, Dropdown Menu:** `TooltipContent`, `SelectContent`, `ComboboxContent`, `AutocompleteContent`, `DropdownMenuContent`, and `DropdownMenuSubContent` now take the same portal and positioning props as `PopoverContent`:

  - `portalContainer` renders the popup inside another node, such as a CSS-scoped root, instead of `document.body`.
  - `anchor` positions the popup against an element other than the trigger.
  - `collisionBoundary`, `collisionPadding`, `collisionAvoidance`, `positionMethod`, `sticky`, `arrowPadding`, and `disableAnchorTracking` go to the positioner.
  - `keepMounted` goes to the portal. `SelectContent` doesn't have it, because Base UI's Select portal doesn't accept it.

  All are optional; leaving them out keeps the current behavior. `DropdownMenuSubContent` used to pass `anchor` to the popup element; it now positions the submenu. Reinstall `tooltip`, `select`, `combobox`, `autocomplete`, or `dropdown-menu` to pick this up.

### Popover anchor, portal container, and positioning props

#### Components

- **Popover:** `PopoverContent` accepts `anchor`, so a popover can be positioned against an element other than its trigger, or opened with no trigger at all. It also accepts `portalContainer`, like `DropdownMenuContent`, to render the popup inside a scoped root instead of `document.body`. If you patched these props into your copy, you can drop the patch. See [Custom Anchor](/docs/components/popover#custom-anchor) and [Portal Container](/docs/components/popover#portal-container).
- `PopoverContent` also passes `collisionBoundary`, `collisionPadding`, `collisionAvoidance`, `positionMethod`, `sticky`, `arrowPadding`, and `disableAnchorTracking` to the positioner, and `keepMounted` to the portal. All are optional; leaving them out keeps the current behavior. Reinstall `popover` to pick this up.

### Table of Contents

#### Components

- **Table of Contents:** now a registry item. Install it with `npx shadcn@latest add @vital-design/table-of-contents`. It's a compact rail of section ticks that expands into the full list of headings on hover or keyboard focus. See [Table of Contents](/docs/components/table-of-contents).

### Dark color tokens

Reinstall the theme to pick up dark colors:

```bash
npx shadcn@latest add @vital-design/vital-theme
```

Light values stay on `:root`. The same custom properties change when an ancestor has `class="dark"`. `prefers-color-scheme` does not switch them. See [Colors → Dark mode](/docs/design-tokens/colors#dark-mode).

Primitive scales, and semantic aliases that point at those scales, have dark values. `background`, `card`, and `popover` are `#232327`, and `input` is `#444447`. The `.dark` ancestor uses that paper and the dark foreground. `border` and `border-overlap` alias scales, so they follow them: white at 0.08 and `#444447`.

**Scale classes switch too.** Under `.dark`, a scale class such as `bg-grayscale-50` or `text-primary-500` resolves to that scale's dark value. This is part of the theme's contract, so a scale class in your own code changes with the mode. Fixed Tailwind colors and arbitrary values do not: `bg-white` stays white and is reserved for marks such as switch thumbs, and `text-white` stays white.

Components used to paint their paper with `bg-white`, which stays white in dark mode. They now use `bg-background`, and some also fix text that was hard to read on dark paper. Reinstall the theme and the items you use:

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

The theme also adds a `dark:` variant that matches inside a `.dark` ancestor.

Known limitations, still waiting on design:

- `warning-foreground` follows the grayscale ink, so it turns white under `.dark`, and text on warning fills loses contrast. The other white foregrounds, such as `primary-foreground`, stay white.
- Avatar and Tag palettes, shadows, and gradients have no dark values.
- Solid buttons keep white text.
- The frosted backdrop in the sidebar-cloud blocks stays light, so their menu text is hard to read in dark mode.
- The info Tooltip and info Toast keep their current dark backgrounds.

### SplitButton menus

#### Components

- **SplitButton:** `splitRender` turns the chevron into a menu trigger, so `<SplitButton splitRender={<DropdownMenuTrigger />}>` inside a `DropdownMenu` opens, positions, and closes the menu without your own state or anchor. `open` is now optional, and `splitLabel` sets the chevron's accessible name. Existing `open` + `splitOnClick` code keeps working. See [SplitButton](/docs/components/split-button). Reinstall `split-button` to pick this up.

### Tag semantics

#### Components

- **Tag:** no longer renders `role="option"` or `aria-selected`. A clickable Tag with `selected` now sets `aria-pressed` on its button. If your tests find Tags with `getByRole('option')`, query by text or `data-slot="tag"` instead. Reinstall `tag` to pick this up.
- **Data Table:** the tags editor shows each choice as a `Tag`, the same pill as the cell, instead of plain text. Reinstall `data-table` to pick this up.

### Pagination

- **[Pagination](/docs/components/pagination):** added composable page links, first/last and previous/next controls, disabled states, and an ellipsis that opens a menu of the hidden pages. Use anchors for navigation or compose native buttons with `render` for in-place updates. Installing `@vital-design/pagination` also installs the angle icons it uses.
- **[Table Pagination](/docs/blocks/table-pagination):** a single-row table footer with page controls, a page jump, rows per page, and the current range. Narrow rows hide the jump field and the page-size select.

```bash
npx shadcn@latest add @vital-design/pagination @vital-design/table-pagination
```

### Breadcrumb

#### Components

- **Breadcrumb:** now available from the registry as `breadcrumb`. See [Breadcrumb](/docs/components/breadcrumb).

### Icons use the design names and 20×20 frames

**Breaking:** icon names now match the design team's icon list. The old registry items are removed.

| Old item                                  | New item                              |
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

Update imports to the new component names: `AngleLeftIcon`, `AngleRightIcon`, `AnglesLeftIcon`, `AnglesRightIcon`, `AngleDownIcon`, `AngleUpIcon`, `XmarkIcon`, `BanIcon`, `CalendarDaysIcon`, `MagnifyingGlassIcon`. Reinstall the components you use; every component that depended on a renamed item now depends on the new one.

The carets take the `Solid` suffix, because a plain name means the Regular style: `CaretDownIcon` and `CaretUpIcon` are now `CaretDownSolidIcon` and `CaretUpSolidIcon` (`@vital-design/icon-caret-down-solid`, `@vital-design/icon-caret-up-solid`). The old names and registry items still work but are deprecated; `CaretDownIcon` re-exports `CaretDownSolidIcon`. Switch to the new names.

New icon items: `icon-angle-down-solid`, `icon-angle-up-solid`, `icon-angle-left-solid`, `icon-angle-right-solid`, `icon-angle-left-to-line`, `icon-angle-right-to-line`, `icon-check-solid`, `icon-minus-solid`, `icon-bars`, `icon-circle-user`, `icon-home`, `icon-inbox`, `icon-life-ring`, `icon-planet-ringed`, `icon-sidebar`, `icon-thumbtack`, `icon-thumbtack-solid`, `icon-bell-slash`, `icon-caret-left-solid`, `icon-caret-right-solid`, `icon-note`, `icon-placeholder`, `icon-placeholder-solid`. `PlaceholderIcon` is the design's `*icons`: a stand-in for a slot that takes any icon. See [Icons → Regular and Solid](/docs/components/icons#regular-and-solid).

Every icon now uses a 20×20 frame with padding, so a `size-*` class sets the frame, not the glyph. Components size icons to the Figma frame: icons inside `Button` (`data-icon`) are 18px (`md`, `icon-md`) and 20px (`lg`, `icon-lg`) with no margin, and `Sidebar` menu icons are 20px. If you set your own icon sizes, check them against the new frames.

Component changes that follow the design list:

- `checkbox` uses `CheckSolidIcon` and `MinusSolidIcon`.
- `number-input` steppers use `CaretUpSolidIcon` and `CaretDownSolidIcon`.
- `split-button` uses the regular angle on white themes and the solid angle on coloured themes.
- The angle, angles, and angle-to-line icons use the redrawn design artwork, so the glyph is 10px tall in the 20px frame instead of 8.3px. This shows in `calendar` and `split-button`.
- `EllipsisIcon` no longer has a built-in 0.55 fill opacity; it takes the text color like every other icon. In `breadcrumb` the collapsed ellipsis is now `grayscale-500`, the same as the other inactive items. If you added `[fill-opacity:1]` to undo it, remove it.
- `data-table` group rows use a 20px `CaretDownSolidIcon` (rotated when collapsed), and the popover option check uses `CheckSolidIcon` like `checkbox`. The selection bar's close icon is 20px and the add-row plus is 18px.

**Temporary artwork.** These icons keep their names and sizes, but the artwork is a placeholder until the design team draws the final version. Only the SVG will change:

- Font Awesome Pro in the design file, so the previous Vittal artwork is used instead: `MagnifyingGlassIcon`, `PlusIcon`, `SpinnerIcon`, `ShieldCheckIcon`, `SquareArrowOutUpRightIcon`.
- Font Awesome Free shapes not yet redrawn: `ClockIcon`, `FlagIcon`, `UserIcon`, `EllipsisIcon`.
- Not in the design file yet: `InfoIcon`, `ClearIcon`, `PanelLeftIcon`.
- Drawn by design but not yet confirmed: `XmarkIcon`, `AngleLeftIcon`, `AngleRightIcon` (and their Solid versions), `AnglesLeftIcon`, `AnglesRightIcon`, `CircleUserIcon`, `ThumbtackSolidIcon`.

### Border tokens

`--border` is now the 0.08 hairline (`grayscale-opacity-200`), the line Figma uses for dividers. It was a solid `#DEDEE2`. A new `--border-overlap` token keeps the solid `#DEDEE2` for edges that stack or cross, where a translucent line would darken. Use it with `border-border-overlap`.

The theme also sets a default border color, so a bare `border`, `border-t`, or `border-b` draws the `--border` hairline. Before, Tailwind v4 drew it in the text color.

Avatar, `AvatarGroupCount`, and the group rails in the Data Table block move to `--border-overlap`, so they look the same as before. The Dialog footer divider and any `border-border` you use for dividers get lighter. A `FieldLabel` that wraps a `Field` (the choice-card layout) draws its outline with a bare `border`, so it also goes from the text color to the hairline. Reinstall the theme and these items:

```bash
npx shadcn@latest add @vital-design/vital-theme
npx shadcn@latest add @vital-design/avatar
```

### Data Table block

**Breaking.** The three data table blocks are replaced by one generic block, `@vital-design/data-table`. You pass it your own `data` and `columns`; it groups rows by any field, up to two levels, with a 新增 row per group. It also has search, sorting, resizable and reorderable columns, row selection with a floating action bar, and inline and popover cell editing. The checkbox and actions columns stay pinned and cast a shadow while other columns scroll under them. A review-task example shows how to wire it up. The block uses the new `@vital-design/icon-gear`.

These ids are retired and leave the registry: `@vital-design/data-table-group-01` (candidate tree), `@vital-design/data-table-group-02` (ESG emission tree), and `@vital-design/data-table-group-04` (editable cells). Copies you already installed keep working, since a block is your own code. To move over, install the new block and port your columns and rows; grouping by a field replaces the fixed tree rows. Not carried over yet: a row count in group headers, more than one left-pinned column, and `columnResizeMode="onEnd"`.

```bash
npx shadcn@latest add @vital-design/data-table
```

See [Data Table](/docs/blocks/data-table).

### Dialog and Sheet heights on mobile

#### Components

- **Dialog:** the popup's max height now follows the viewport it sits in (`max-h-full`) instead of `calc(100vh-2rem)`. On mobile browsers, `100vh` is taller than the visible area while the address bar shows, so a tall dialog ran under the toolbar and lost its bottom spacing. It now keeps the viewport's 1rem padding and scrolls inside. If you added your own `max-h-[calc(100dvh-…)]` to work around this, you can drop it. Reinstall `dialog` to pick this up.
- **Sheet:** `top` and `bottom` sheets cap at `80dvh` instead of `80vh`, to match the `h-dvh` that `left` and `right` sheets already use. Reinstall `sheet` to pick this up.

## October 2026

### React 19

The registry and the docs site are developed and tested on React 19. New projects should use React 19. See [Installation](/docs/getting-started/installation).

### Link button

#### Components

- **Button:** added `LinkButton`, a link styled as a button. It shares Button's variants, themes, and sizes, renders `<a>` (or a router link via `render`), and keeps link semantics. Use it instead of `<Button nativeButton={false} render={<a />}>`, which reports links as buttons. See [Button → Link](/docs/components/button#link).

### Table stripes and column resize

#### Table

[Table](/docs/components/table) can stripe body rows. `striped` paints even rows. `striped="odd"` paints the other rows. Set `--table-stripe` and `--table-row-hover` on the table to change the colors.

Reinstall the table to pick this up:

```bash
npx shadcn@latest add @vital-design/table
```

**Breaking:** hover, expanded, and selected row backgrounds no longer use `bg-grayscale-opacity-100`. They read `--table-row-hover`. With `striped` left off, that variable still falls back to `--grayscale-opacity-100`, so the default look stays the same.

- `hover:bg-grayscale-opacity-100` → `hover:bg-[var(--table-row-hover,var(--grayscale-opacity-100))]`
- `data-[state=selected]:bg-grayscale-opacity-100` → `data-[state=selected]:bg-[var(--table-row-hover,var(--grayscale-opacity-100))]`

`TableHead` is now `position: relative`. An absolutely positioned child lines up with the header cell. If one of yours was lined up with an ancestor outside the cell, point it at the cell instead.

#### Icons

Caret up and caret down are new registry icons. See [Icons](/docs/components/icons).

```bash
npx shadcn@latest add @vital-design/icon-caret-up
npx shadcn@latest add @vital-design/icon-caret-down
```

#### Data tables

> Both blocks have since been retired. Use [Data Table](/docs/blocks/data-table) instead. The commands below apply only to the original release.

Data Table group 01 and group 02 can resize columns. Drag the header edge. `columnResizeMode` defaults to `onChange`. Use `onEnd` on a wide table with many pinned columns so the columns stay put until you release.

Reinstall both blocks. Group 02 also swaps its sort icon from chevron up to the caret pair, and drops `@vital-design/icon-chevron-up`. `@vital-design/icon-chevron-down` stays for the row rail. The sort label truncates so the caret stays visible when a column gets narrow.

```bash
npx shadcn@latest add @vital-design/data-table-group-01
npx shadcn@latest add @vital-design/data-table-group-02
```

## September 2026

### Registry on vittal.design

The documentation site and the shadcn-compatible registry now publish together at [vittal.design](https://vittal.design). This entry is a snapshot of what is available today. Later entries will list only what changed.

#### Install

Add the registry, then install items with the shadcn CLI. See [Installation](/docs/getting-started/installation).

```bash
npx shadcn@latest add @vital-design/button
```

Registry URL: `https://vittal.design/r/{name}.json`

#### Components

**Foundation:** [Alert](/docs/components/alert), [Avatar](/docs/components/avatar), [Badge](/docs/components/badge), [Button](/docs/components/button), [Button Group](/docs/components/button-group), [Chip](/docs/components/chip), [Icons](/docs/components/icons), [Item](/docs/components/item), [Label](/docs/components/label), [Separator](/docs/components/separator), [Skeleton](/docs/components/skeleton), [Spinner](/docs/components/spinner), [Split Button](/docs/components/split-button), [Tag](/docs/components/tag)

**Inputs:** [Checkbox](/docs/components/checkbox), [Editable](/docs/components/editable), [Field](/docs/components/field), [Input](/docs/components/input), [Number Input](/docs/components/number-input), [Radio Group](/docs/components/radio-group), [Search Bar](/docs/components/search-bar), [Slider](/docs/components/slider), [Switch](/docs/components/switch), [Textarea](/docs/components/textarea)

**Pickers and menus:** [Autocomplete](/docs/components/autocomplete), [Calendar](/docs/components/calendar), [Combobox](/docs/components/combobox), [Command](/docs/components/command), [Dropdown Menu](/docs/components/dropdown-menu), [Popover](/docs/components/popover), [Select](/docs/components/select), [Time Picker](/docs/components/time-picker)

**Overlays and feedback:** [Dialog](/docs/components/dialog), [Sheet](/docs/components/sheet), [Toast](/docs/components/toast), [Tooltip](/docs/components/tooltip)

**Layout and data:** [Card](/docs/components/card), [Collapsible](/docs/components/collapsible), [Progress](/docs/components/progress), [Resizable](/docs/components/resizable), [Scroll Area](/docs/components/scroll-area), [Sidebar](/docs/components/sidebar), [Table](/docs/components/table), [Tabs](/docs/components/tabs), [Toolbar](/docs/components/toolbar)

#### Blocks

- Cloud Sidebar: [flat](/docs/blocks/sidebar/cloud/flat), [inline submenus](/docs/blocks/sidebar/cloud/inline-submenus), [collapsible submenus](/docs/blocks/sidebar/cloud/collapsible-submenus), [dropdown submenus](/docs/blocks/sidebar/cloud/dropdown-submenus), [secondary nav](/docs/blocks/sidebar/cloud/secondary-nav), [header actions](/docs/blocks/sidebar/cloud/header-actions)
- Data Table: group 01, group 02, group 04 (now merged into [Data Table](/docs/blocks/data-table))

#### Tokens

[Colors](/docs/design-tokens/colors), [typography](/docs/design-tokens/typography), [radius](/docs/design-tokens/radius), and [effects](/docs/design-tokens/effects) ship as CSS variables with the registry theme.

#### Platform

- Components use **Base UI** primitives and **Tailwind CSS 4**
- Style isolation follows the `data-slot` convention in [Tailwind CSS Setup](/docs/getting-started/tailwind-setup)
- Agent index: [llms.txt](/llms.txt)
