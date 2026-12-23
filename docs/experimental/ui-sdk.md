# Vittal Design + ui-sdk

> Experimental. Use @ui-sdk as the runtime for Vital UI in React, Svelte, Vue, Solid or Web Components.

> **Experimental**
>
> `@fed/vital-ui` isn't published yet, and its API may change.
> For React apps, the [registry](/docs/registry) is the supported way
> to use Vittal Design.

The [Vittal Design System](/docs/experimental/design-system) is CSS; it needs a runtime for behavior: state, keyboard, focus and ARIA. [`@ui-sdk`](https://ui-sdk.dev) is one such runtime. Its bindings for React, Svelte, Vue, Solid and Web Components render the same `data-slot` and state attributes, so VD's styles apply unchanged. VD adds nothing on top except primitives for the components only VD has.

## One screen, three frameworks

The same notification settings form, live. Only the component syntax changes between tabs.

```tsx title="react/NotificationSettings.tsx"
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
        <Button type="button" data-theme="default">
          Cancel
        </Button>
        <Button type="button" data-theme="primary">
          Save
        </Button>
      </div>
    </form>
  );
}
```

```svelte title="svelte/NotificationSettings.svelte"
<script lang="ts">
  import { Button } from '@ui-sdk/svelte/button';
  import { Field, FieldLabel } from '@ui-sdk/svelte/field';
  import { Input } from '@ui-sdk/svelte/input';
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectItemText,
    SelectTrigger,
    SelectValue,
  } from '@ui-sdk/svelte/select';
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
        <SelectItem value="taipei">
          <SelectItemText>Taipei</SelectItemText>
        </SelectItem>
        <SelectItem value="tokyo">
          <SelectItemText>Tokyo</SelectItemText>
        </SelectItem>
      </SelectContent>
    </Select>
  </Field>

  <div class="form-actions">
    <Button type="button" data-theme="default">Cancel</Button>
    <Button type="button" data-theme="primary">Save</Button>
  </div>
</form>
```

```html title="web/NotificationSettings.html"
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
    <ui-switch default-checked><ui-switch-thumb></ui-switch-thumb></ui-switch>
  </ui-field>

  <ui-field name="region">
    <ui-field-label>Region</ui-field-label>
    <ui-select default-value="taipei">
      <ui-select-trigger>
        <button type="button"><ui-select-value></ui-select-value></button>
      </ui-select-trigger>
      <ui-select-content side-offset="8">
        <ui-select-item value="taipei">
          <ui-select-item-text>Taipei</ui-select-item-text>
        </ui-select-item>
        <ui-select-item value="tokyo">
          <ui-select-item-text>Tokyo</ui-select-item-text>
        </ui-select-item>
      </ui-select-content>
    </ui-select>
  </ui-field>

  <div class="form-actions">
    <ui-button><button type="button" data-theme="default">Cancel</button></ui-button>
    <ui-button><button type="button" data-theme="primary">Save</button></ui-button>
  </div>
</form>
```

All three load the same stylesheet. The button row is layout you own, built from VD's spacing scale:

```css title="screen.css"
@import '@fed/vital-ui/tokens.css';
@import '@fed/vital-ui/styles.css';

/* Layout you own, built from VD's 4px spacing scale. */
.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
```

The package tests render this screen with all three bindings and check that every styled part gets the same computed styles (`packages/vital-ui/test/cross-framework.test.tsx`).

## Set up

1. Install your framework's binding. All `@ui-sdk` packages share one version.

   | Stack                       | Binding          |
   | --------------------------- | ---------------- |
   | React                       | `@ui-sdk/react`  |
   | Svelte 5                    | `@ui-sdk/svelte` |
   | Vue                         | `@ui-sdk/vue`    |
   | Solid                       | `@ui-sdk/solid`  |
   | Web Components / plain HTML | `@ui-sdk/web`    |

   React, Svelte and Web Components are tested. Vue and Solid use the same `@ui-sdk` contract but aren't tested yet.

2. Load [VD's CSS](/docs/experimental/design-system#load-the-css).

3. Use the `@ui-sdk` components and put VD's `data-*` attributes on the element that carries `data-slot`. In React, Svelte, Vue and Solid, pass them to the component. `@ui-sdk/web` wraps native controls, so they go on the inner element: `<ui-button><button data-theme="primary">`.

Don't set state attributes such as `data-checked` yourself; set the component's props and `@ui-sdk` renders them.

### Without a build step

A single HTML file works too, which is handy for prototypes and agents: load VD's CSS from this site and each `@ui-sdk/web` element from a CDN. Use the `@ui-sdk` version VD is tested with.

```html
<link rel="stylesheet" href="https://vittal.design/vital-ui/v0/tokens.css" />
<link rel="stylesheet" href="https://vittal.design/vital-ui/v0/styles.css" />
<script type="module" src="https://esm.sh/@ui-sdk/web@0.1.0-beta.23/button"></script>
<script type="module" src="https://esm.sh/@ui-sdk/web@0.1.0-beta.23/switch"></script>

<ui-button><button data-theme="primary">Save</button></ui-button>
<ui-switch aria-label="Weekly digest"><ui-switch-thumb></ui-switch-thumb></ui-switch>
```

`https://vittal.design/vital-ui/v0/verify.js` checks the rendered page against the contract, and `primitives.js` next to it has the VD-only primitives.

## VD-only components

SplitButton has no `@ui-sdk` equivalent. VD ships its behavior as a primitive built with `@ui-sdk/core`; bind it with your framework's `createParts`:

```ts
import { splitButton } from '@fed/vital-ui/primitives';
import { createParts } from '@ui-sdk/react/primitive';

// or @ui-sdk/svelte/primitive

const parts = createParts(splitButton, {
  root: 'div',
  action: 'button',
  separator: 'span',
  trigger: 'button',
});

export const SplitButton = parts.Root; // props: theme, size, disabled, onAction
export const SplitButtonAction = parts.Action;
export const SplitButtonSeparator = parts.Separator;
export const SplitButtonTrigger = parts.Trigger; // give it an aria-label
```

`@ui-sdk/core` is an optional peer dependency of `@fed/vital-ui`, needed only for primitives. Use the same version as your binding.

## Svelte with Vite

`@ui-sdk/svelte` ships uncompiled `.svelte` files. When you use VD primitives, exclude both packages from pre-bundling so they share one `@ui-sdk/core`:

```ts title="vite.config.ts"
optimizeDeps: {
  exclude: ['@ui-sdk/svelte', '@ui-sdk/core'],
},
```
