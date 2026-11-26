# `@fed/vital-contract` (Experimental)

Vital Design as a contract: **`data-slot` + `data-*` → style**. Any implementation that renders the same attributes looks like Vital Design.

The package ships the theme and the styles, plus primitives for behavior that only Vital Design has. Component behavior comes from the `@ui-sdk` binding you install for your own framework (`@ui-sdk/react`, `@ui-sdk/svelte`, `@ui-sdk/vue`, `@ui-sdk/solid` or `@ui-sdk/web`).

## What's in the package

| Export | Contents |
| --- | --- |
| `@fed/vital-contract/tokens.css` | Plain CSS `:root` / `.dark` variables built from `tokens/` |
| `@fed/vital-contract/styles.css` | Styles for every component in the contract |
| `@fed/vital-contract/styles/<component>.css` | One component's styles |
| `@fed/vital-contract/primitives` | Vital Design-only primitives built with `@ui-sdk/core`'s `definePrimitive` (`splitButton`) |

## Usage

Install your framework's binding and the contract:

```sh
pnpm add @ui-sdk/svelte @fed/vital-contract
```

Load the CSS once:

```css
@import '@fed/vital-contract/tokens.css';
@import '@fed/vital-contract/styles.css';
```

Use `@ui-sdk` components as usual. Variants are `data-*` attributes on the element that carries `data-slot`:

```svelte
<script>
  import { Button } from '@ui-sdk/svelte/button';
  import { Switch, SwitchThumb } from '@ui-sdk/svelte/switch';
</script>

<Button data-theme="primary" data-size="lg">Save</Button>
<Switch aria-label="Weekly digest"><SwitchThumb /></Switch>
```

`@ui-sdk/web` wraps native controls, so put the attributes on the inner element:

```html
<ui-button><button type="button" data-theme="primary">Save</button></ui-button>
```

Pure-style components (Badge, Tag, Card, Alert) need no `@ui-sdk` module; write the `data-slot` markup directly.

### Vital Design primitives

Bind a primitive with your framework's `createParts`:

```ts
import { splitButton } from '@fed/vital-contract/primitives';
import { createParts } from '@ui-sdk/svelte/primitive'; // or @ui-sdk/react/primitive, @ui-sdk/web

const { Root: SplitButton, Action, Separator, Trigger } = createParts(splitButton, {
  root: 'div',
  action: 'button',
  separator: 'span',
  trigger: 'button',
});
```

`@ui-sdk/core` is an optional peer dependency, needed only for `primitives`. Use the same version as your `@ui-sdk` binding.

### Vite and Svelte

`@ui-sdk/svelte` ships uncompiled `.svelte` files. When using `primitives` with it, exclude both from dependency pre-bundling so the binding and the primitive share one `@ui-sdk/core`:

```ts
optimizeDeps: { exclude: ['@ui-sdk/svelte', '@ui-sdk/core'] }
```

## Cascade layers

Every stylesheet declares `@layer ui-sdk, theme, base, components, utilities;` and places component rules inside `@layer components`:

- Beats `@ui-sdk/web` default display rules (`@layer ui-sdk`) and Tailwind v4 Preflight (`@layer base`) regardless of import order.
- Yields to Tailwind v4 utilities (`@layer utilities`) and unlayered consumer CSS without `!important`.

## Verification

```bash
pnpm --filter @fed/vital-contract typecheck
pnpm --filter @fed/vital-contract test
```

`test/cross-framework.test.tsx` renders the same settings screen with `@ui-sdk/react`, `@ui-sdk/web` and `@ui-sdk/svelte` and checks that every contract slot gets the same computed styles.
