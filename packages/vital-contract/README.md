# `@fed/vital-contract` (Experimental)

Framework-agnostic Vital Design package separating **Tokens**, **Behavior (`@ui-sdk/core`)**, and **Styles (`[data-slot]` CSS)**.

## Architecture & Role of `@ui-sdk/core`

| Category | Examples | Role of `@ui-sdk/core` | What lives in this package |
| --- | --- | --- | --- |
| **Pure visual** | `Alert`, `Badge`, `Card`, `Tag` | None (zero JS runtime) | `src/styles/{alert,badge,card,tag}.css` |
| **Standard interactive** | `Button`, `Checkbox`, `Dialog`, `Field`, `Input`, `Menu`, `Popover`, `Radio`, `Select`, `Separator`, `Switch`, `Tabs`, `Textarea`, `Tooltip` | Re-exported directly from `@ui-sdk/core`, `@ui-sdk/react`, and `@ui-sdk/web` — no state-machine rewrite | `src/styles/*.css` + unified re-exports in `primitives` / `react` / `web` |

## Exports

- **Tokens**: `@fed/vital-contract/tokens.css` — pure CSS `:root` / `.dark` variables built from `tokens/`
- **Styles**:
  - `@fed/vital-contract/styles.css` — all component styles
  - `@fed/vital-contract/styles/<component>.css` — per-component standalone stylesheet
- **Behavior (framework-agnostic)**: `@fed/vital-contract/primitives` — re-exported `@ui-sdk/core` primitives
- **React bindings**: `@fed/vital-contract/react` — re-exported `@ui-sdk/react` components
- **Web Components bindings**: `@fed/vital-contract/web` — registers `@ui-sdk/web` custom elements (`<ui-*>`)

## Cascade Layer Contract

Every stylesheet declares `@layer ui-sdk, theme, base, components, utilities;` and places component rules inside `@layer components`:

- Beats `@ui-sdk/web` default display rules (`@layer ui-sdk`) and Tailwind v4 Preflight (`@layer base`) regardless of import order.
- Yields to Tailwind v4 utilities (`@layer utilities`) and unlayered consumer CSS without `!important`.

## Usage

### React + Tailwind CSS v4

```css
@import 'tailwindcss';
@import '@fed/vital-contract/tokens.css';
@import '@fed/vital-contract/styles.css';
```

```tsx
import { Button } from '@fed/vital-contract/react';

export function Actions() {
  return (
    <div className="flex items-center gap-3">
      <Button data-theme="primary">Save</Button>
    </div>
  );
}
```

### Web Components (Zero Framework)

```ts
import '@fed/vital-contract/tokens.css';
import '@fed/vital-contract/styles.css';
import '@fed/vital-contract/web';
```

```html
<ui-switch aria-label="Notifications">
  <ui-switch-thumb></ui-switch-thumb>
</ui-switch>
```

## Verification

```bash
pnpm --filter @fed/vital-contract typecheck
pnpm --filter @fed/vital-contract test
```
