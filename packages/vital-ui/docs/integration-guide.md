# Building UI with Vittal Design

This guide is for anyone, person or agent, who builds a screen with Vittal Design (VD) in their own stack. It uses one example screen throughout: a notification settings form.

The exact list of components, attributes and rules is in `support.yaml`, the design rules (page patterns, component choice, layout, copy) stay in vittal-design-rules; `dist/llms.txt` writes out the contract with links to them at the commit in `rules.lock.yaml`. This guide explains how to use them.

## 1. What VD gives you

VD is a contract: **`data-slot` + `data-*` → style**.

- **Behavior** (state, keyboard, focus, ARIA) comes from [`@ui-sdk`](https://ui-sdk.dev), the binding for your framework. VD doesn't wrap it.
- **Look** comes from VD's CSS. It only reads `data-slot` and `data-*` attributes, which every `@ui-sdk` binding renders the same way.
- **VD-only behavior**, such as SplitButton, ships as primitives you bind with your framework's `@ui-sdk` tooling.

That gives two layers:

1. **Components in the contract** (see the table in section 6) must follow it: use the listed `@ui-sdk` module, the listed `data-*` values, and the rules.
2. **Everything else** you may build freely, but style it only with VD tokens: colors, radii, shadows, font and spacing from section 7. Never hard-code those values.

## 2. Set up

Install your framework's binding and the contract. All `@ui-sdk` packages share one version; use the range in `support.yaml` (`uiSdk`).

| Stack                       | Install          |
| --------------------------- | ---------------- |
| React                       | `@ui-sdk/react`  |
| Svelte 5                    | `@ui-sdk/svelte` |
| Vue                         | `@ui-sdk/vue`    |
| Solid                       | `@ui-sdk/solid`  |
| Web Components / plain HTML | `@ui-sdk/web`    |

```sh
pnpm add @ui-sdk/react @fed/vital-ui
```

Load the CSS once, tokens first:

```css
@import '@fed/vital-ui/tokens.css';
@import '@fed/vital-ui/styles.css';
```

The styles live in `@layer components`. Tailwind v4 utilities (`@layer utilities`) and your own unlayered CSS override them without `!important`, so you can still adjust a single instance.

**Dark mode:** add `class="dark"` to an ancestor, usually `<html>`.

**Svelte with Vite:** `@ui-sdk/svelte` ships uncompiled `.svelte` files. If you use VD primitives, exclude both packages from pre-bundling so they share one `@ui-sdk/core`:

```ts
// vite.config.ts
optimizeDeps: { exclude: ['@ui-sdk/svelte', '@ui-sdk/core'] },
```

React, Svelte and Web Components are verified by the package tests (`test/cross-framework.test.tsx`). Vue and Solid use the same `@ui-sdk` contract but aren't tested here yet.

## 3. Build the screen

The same screen in three stacks. The CSS is identical in all three; only the component syntax changes.

`data-slot="field-group"` is VD's form stack: fields 20px apart. The button row is layout you own (see section 7), built from VD's spacing scale:

```css
.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
```

### React

```tsx
import { Button } from '@ui-sdk/react/button';
import { Field, FieldLabel } from '@ui-sdk/react/field';
import { Input } from '@ui-sdk/react/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemText,
  SelectTrigger,
  SelectValue,
} from '@ui-sdk/react/select';
import { Switch, SwitchThumb } from '@ui-sdk/react/switch';

export function NotificationSettings() {
  return (
    <form data-slot="field-group">
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input required defaultValue="team@vital.design" />
      </Field>

      <Field data-orientation="horizontal">
        <FieldLabel>Weekly digest</FieldLabel>
        <Switch defaultChecked>
          <SwitchThumb />
        </Switch>
      </Field>

      <Field name="region">
        <FieldLabel>Region</FieldLabel>
        <Select defaultValue="taipei">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent sideOffset={8}>
            <SelectItem value="taipei">
              <SelectItemText>Taipei</SelectItemText>
            </SelectItem>
            <SelectItem value="tokyo">
              <SelectItemText>Tokyo</SelectItemText>
            </SelectItem>
          </SelectContent>
        </Select>
      </Field>

      <div className="form-actions">
        <Button data-theme="default">Cancel</Button>
        <Button data-theme="primary">Save</Button>
      </div>
    </form>
  );
}
```

### Svelte

```svelte
<script lang="ts">
  import { Button } from '@ui-sdk/svelte/button';
  import { Field, FieldLabel } from '@ui-sdk/svelte/field';
  import { Input } from '@ui-sdk/svelte/input';
  import { Select, SelectContent, SelectItem, SelectItemText, SelectTrigger, SelectValue } from '@ui-sdk/svelte/select';
  import { Switch, SwitchThumb } from '@ui-sdk/svelte/switch';
</script>

<form data-slot="field-group">
  <Field name="email">
    <FieldLabel>Email</FieldLabel>
    <Input required defaultValue="team@vital.design" />
  </Field>

  <Field data-orientation="horizontal">
    <FieldLabel>Weekly digest</FieldLabel>
    <Switch defaultChecked>
      <SwitchThumb />
    </Switch>
  </Field>

  <Field name="region">
    <FieldLabel>Region</FieldLabel>
    <Select defaultValue="taipei">
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectContent sideOffset={8}>
        <SelectItem value="taipei"><SelectItemText>Taipei</SelectItemText></SelectItem>
        <SelectItem value="tokyo"><SelectItemText>Tokyo</SelectItemText></SelectItem>
      </SelectContent>
    </Select>
  </Field>

  <div class="form-actions">
    <Button data-theme="default">Cancel</Button>
    <Button data-theme="primary">Save</Button>
  </div>
</form>
```

### Web Components and plain HTML

```html
<script type="module">
  import '@ui-sdk/web/button';
  import '@ui-sdk/web/field';
  import '@ui-sdk/web/input';
  import '@ui-sdk/web/select';
  import '@ui-sdk/web/switch';
</script>

<form data-slot="field-group">
  <ui-field name="email">
    <ui-field-label>Email</ui-field-label>
    <ui-input><input required value="team@vital.design" /></ui-input>
  </ui-field>

  <ui-field data-orientation="horizontal">
    <ui-field-label>Weekly digest</ui-field-label>
    <ui-switch default-checked
      ><ui-switch-thumb></ui-switch-thumb
    ></ui-switch>
  </ui-field>

  <ui-field name="region">
    <ui-field-label>Region</ui-field-label>
    <ui-select default-value="taipei">
      <ui-select-trigger>
        <button type="button">
          <ui-select-value></ui-select-value>
        </button>
      </ui-select-trigger>
      <ui-select-content side-offset="8">
        <ui-select-item value="taipei"
          ><ui-select-item-text
            >Taipei</ui-select-item-text
          ></ui-select-item
        >
        <ui-select-item value="tokyo"
          ><ui-select-item-text
            >Tokyo</ui-select-item-text
          ></ui-select-item
        >
      </ui-select-content>
    </ui-select>
  </ui-field>

  <div class="form-actions">
    <ui-button
      ><button type="button" data-theme="default">
        Cancel
      </button></ui-button
    >
    <ui-button
      ><button type="button" data-theme="primary">
        Save
      </button></ui-button
    >
  </div>
</form>
```

Pure-style components (Badge, Tag, Card, inline Alert) need no `@ui-sdk` module in any stack. Write the markup:

```html
<span data-slot="badge" data-variant="warning">New</span>
<span data-slot="tag" data-variant="tint" data-color="teal"
  >Beta</span
>
```

## 4. Where attributes go

Put every `data-*` attribute on **the element that carries `data-slot`**.

- React, Svelte, Vue, Solid: pass it to the component (`<Button data-theme="primary">`); the binding puts it on the rendered element.
- `@ui-sdk/web` wraps native controls. `<ui-button>` gives `data-slot="button"` to the `<button>` inside it, so the attribute goes there: `<ui-button><button data-theme="primary">`.

State attributes (`data-checked`, `data-disabled`, `data-invalid`, `data-open`, `data-required`…) come from `@ui-sdk`. Don't set them yourself; set the component's props (`disabled`, `required`, `invalid` on `Field`) instead.

## 5. VD-only components

SplitButton and the Grid (data-table) have no `@ui-sdk` equivalent. VD ships their behavior as primitives; bind them with your framework's `createParts`. SplitButton:

```ts
// split-button.ts
import { splitButton } from '@fed/vital-ui/primitives';
import { createParts } from '@ui-sdk/react/primitive';

// or @ui-sdk/svelte/primitive

const parts = createParts(splitButton, {
  root: 'div',
  action: 'button',
  separator: 'span',
  trigger: 'button',
});

export const SplitButton = parts.Root;
export const SplitButtonAction = parts.Action;
export const SplitButtonSeparator = parts.Separator;
export const SplitButtonTrigger = parts.Trigger;
```

```tsx
<SplitButton theme="primary" size="lg" onAction={publish}>
  <SplitButtonAction>Publish</SplitButtonAction>
  <SplitButtonSeparator />
  <SplitButtonTrigger aria-label="More publish options" />
</SplitButton>
```

The Grid's `dataTable` primitive writes the Table slots with `data-variant="grid"`, so its styles are the ones above. It gives the body one Tab stop with arrow keys, edits cells in place (Enter, F2, typing or a double click; Enter and Tab save, Escape cancels), sorts by a column header, selects rows and resizes columns. Bind its parts with `createParts`; cells and controls are keyed by row and column, so write them with `usePart` (`support.yaml` has the binding, and `test/bindings/data-table-react.ts` / `-svelte.ts` are complete ones):

```tsx
<DataTable rowIds={ids} cols={3} selectable cellValue={(row) => names[row]} onCellCommit={rename}>
  <thead data-slot="table-header">
    <tr data-slot="table-row">
      <DataTableHead value="select"><DataTableSelectAll aria-label="Select all"><DataTableSelectAllIndicator /></DataTableSelectAll></DataTableHead>
      <DataTableHead value="name"><DataTableColumnHeader value="name">Name</DataTableColumnHeader><DataTableResizeHandle value="name" aria-label="Resize Name" /></DataTableHead>
      <DataTableHead value="actions" aria-label="Actions" />
    </tr>
  </thead>
  <tbody data-slot="table-body">
    {ids.map((id, row) => (
      <DataTableRow key={id} value={id}>
        <DataTableCell row={row} col={0} control>
          <DataTableSelect value={id} row={row} col={0} aria-label={`Select ${names[row]}`}><DataTableSelectIndicator value={id} /></DataTableSelect>
        </DataTableCell>
        <DataTableCell row={row} col={1} editable>
          {({ editing }) => (editing ? <DataTableEditor aria-label="Name" /> : <DataTableDisplay>{names[row]}</DataTableDisplay>)}
        </DataTableCell>
        <DataTableCell row={row} col={2} control>
          <DataTableControl row={row} col={2} data-slot="button" data-variant="text" data-size="icon-lg" aria-label={`More for ${names[row]}`} />
        </DataTableCell>
      </DataTableRow>
    ))}
  </tbody>
</DataTable>
```

The primitive sets `data-theme` and `data-size` from its `theme` and `size` options. For Web Components, `test/bindings/split-button-web.ts` shows the `@ui-sdk/web` `createParts` version that registers `<vd-split-button>`.

## 6. The contract at a glance

`support.yaml` has the full detail for each row: slots, every attribute value, and rules.

| Component                   | Behavior from                     | VD attributes                                                                    |
| --------------------------- | --------------------------------- | -------------------------------------------------------------------------------- |
| Button                      | `@ui-sdk/*/button`                | `data-variant`, `data-theme`, `data-size`                                        |
| SplitButton                 | `primitives` (`splitButton`)      | `theme`, `size` options                                                          |
| Field, Input, Textarea      | `field`, `input`, `textarea`      | `data-orientation` (Field), `data-appearance` (Input)                            |
| Select                      | `select`                          | —                                                                                |
| Checkbox, Radio, Switch     | `checkbox`, `radio`, `switch`     | Checkbox and Radio rows: `<label data-slot="choice">`                            |
| Tabs                        | `tabs`                            | `data-variant="pill"` (Tabs), `data-bordered` (TabsList)                         |
| Dialog                      | `dialog`                          | `data-size` (DialogContent)                                                      |
| AlertDialog (confirmations) | `alert-dialog`                    | `data-size` (AlertDialogContent)                                                 |
| Popover, Tooltip            | `popover`, `tooltip`              | —                                                                                |
| Menu                        | `menu`                            | `destructive` prop                                                               |
| Separator                   | `separator`                       | `data-orientation`                                                               |
| Number Input                | `number-input`                    | —                                                                                |
| Chips                       | `toggle` (ToggleGroup `multiple`) | `data-variant="chips"` (ToggleGroup)                                             |
| Avatar, Avatar group        | `avatar`; group is markup only    | `data-size`, `data-color`, `data-disabled`; `data-variant="overlapping"` (group) |
| Pagination                  | `pagination`                      | — (ellipsis goes in a MenuTrigger)                                               |
| Breadcrumb                  | — (markup)                        | `data-size="lg"` on `breadcrumb`; ellipsis goes in a MenuTrigger                 |
| Search bar                  | `input` (InputGroup)              | `data-variant="search-primary"` or `"search-secondary"` on `input-group`         |
| Progress                    | `progress`                        | `data-status="warning"` or `"success"` on `progress`                             |
| Slider                      | `slider`                          | —                                                                                |
| Toast                       | `toast`                           | `data-type` from `toast.success()` etc.; region `side="top" align="center"`      |
| Segmented                   | `segmented-control`               | `data-fill` on `segmented-control` for equal items                               |
| Combobox (Select + search)  | `combobox`                        | — (search goes in `combobox-search-bar` inside the content)                          |
| Autocomplete                | `autocomplete`                    | — (input and trigger in `autocomplete-input-group`)                                    |
| Toolbar (batch actions)     | `toolbar`                         | `data-variant="batch"` on `toolbar`; `data-theme="primary"` for select-all      |
| Date picker / Calendar      | `date-picker` (+ `time-input`)    | — (field, header, presets and time panel are `data-slot` wrappers; see `support.yaml`) |
| Badge, Tag, Card, Alert     | markup only                       | Badge and Tag: `data-variant`, `data-size`, `data-color`…                        |

Rules that are easy to miss:

- **Figma comes first.** Values marked `discouraged` in `support.yaml` exist only for older screens; don't use them.
- **Overlays sit 8px from their trigger**: pass `sideOffset={8}` (`side-offset="8"` on Web Components) to Select, Popover, Tooltip and Menu content.
- **Menus don't hold checkbox or radio items.** For choosing data, use Select.
- **Radio is for up to 5 options**; use Select beyond that.
- **Checkbox and Radio rows** are `<label data-slot="choice">` (control first, then the text), placed directly in `checkbox-group` or `radio-group`. The group handles spacing and alignment.
- **Confirmations use AlertDialog**, not Dialog.
- **One primary button per group.**

## 7. Building beyond the contract

For anything not in the table, such as a stats card, an empty state or a page layout, build it yourself with `@ui-sdk` components where they help, and style it with VD tokens only:

```css
.stat-card {
  padding: 16px 24px;
  border-radius: var(--radius-sm);
  background-color: var(--background);
  box-shadow: var(--shadow-base);
  font-family: var(--font-sans);
  color: var(--grayscale-opacity-800);
}

.stat-card .label {
  font-size: 12px;
  line-height: 16px;
  color: var(--grayscale-opacity-600);
}

.stat-card .value {
  font-size: 16px;
  line-height: 24px;
  font-weight: 500;
}
```

`support.yaml` → `foundation` lists the tokens to pick from: text, border, surface, brand and status colors; radii; shadows; the font; the 4px spacing scale; and how to size and color icons. Dark mode then works without extra CSS, because every token has a `.dark` value. The type scale (H1 24/32 for page titles, H2 20/32 for sections, H3 16/24 for blocks) is `foundation.type`: `font-size: var(--text-h1); line-height: var(--text-h1--line-height)`.

If you find yourself building something from the table yourself, use the contract component instead.

For icons, use Vittal Design's own set instead of drawing paths: load `icons.css` and write `<span data-slot="icon" data-name="bell" aria-hidden="true"></span>` (the names are listed under Icon in `llms.txt`). With a bundler, use `icons.json` through unplugin-icons or the Iconify Tailwind plugin; in a page that can't load images from another host, inline the `<svg>` from `icons/<name>.svg`.

## 8. Checklist before you finish

- [ ] `tokens.css` and `styles.css` are loaded once, tokens first.
- [ ] Every contract component comes from the listed `@ui-sdk` module or VD primitive.
- [ ] `data-*` values are in `support.yaml`, none are `discouraged`, and they sit on the `data-slot` element.
- [ ] Overlays use `sideOffset={8}`.
- [ ] Custom parts use only VD tokens: no hex colors, literal shadows or font families.
- [ ] The screen looks right with `class="dark"` on `<html>`.
