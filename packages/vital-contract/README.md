# `@fed/vital-contract` (Experimental)

Framework-agnostic Vital Design package separating **Tokens**, **Behavior (`@ui-sdk/core`)**, and **Styles (`[data-slot]` CSS)**.

## Architecture & Role of `@ui-sdk/core`

| Category | Examples | Role of `@ui-sdk/core` | What lives in this package |
| --- | --- | --- | --- |
| **Pure visual** | `Alert`, `Badge`, `Card`, `Tag` | None (zero JS runtime) | `src/styles/{alert,badge,card,tag}.css` |
| **Standard interactive** | `Button`, `Checkbox`, `Dialog`, `Field`, `Input`, `Menu`, `Popover`, `Radio`, `Select`, `Separator`, `Switch`, `Tabs`, `Textarea`, `Tooltip` | Re-exported directly from `@ui-sdk/core`, `@ui-sdk/react`, and `@ui-sdk/web` — no state-machine rewrite | `src/styles/*.css` + unified re-exports in `primitives` / `react` / `web` |
| **VD-exclusive interactive** | `SplitButton` (future: `TreeSelect`, `SearchBar`) | Built once with `@ui-sdk/core`'s `definePrimitive()` in `src/primitives/`, then bound to React (`@ui-sdk/react/primitive`) and Web (`@ui-sdk/web`) via `createParts()` | `src/primitives/split-button.ts` + `src/react/split-button.ts` + `src/web/split-button.ts` + `src/styles/split-button.css` |

## Exports

- **Tokens**: `@fed/vital-contract/tokens.css` — pure CSS `:root` / `.dark` variables built from `tokens/`
- **Styles**:
  - `@fed/vital-contract/styles.css` — all component styles
  - `@fed/vital-contract/styles/<component>.css` — per-component standalone stylesheet
- **Behavior (framework-agnostic)**: `@fed/vital-contract/primitives` — re-exported `@ui-sdk/core` primitives + VD custom primitives (`splitButton`)
- **React bindings**: `@fed/vital-contract/react` — re-exported `@ui-sdk/react` components + `SplitButton*`
- **Web Components bindings**: `@fed/vital-contract/web` — registers `@ui-sdk/web` custom elements (`<ui-*>`) + `<vd-split-button*>`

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
import {
  Button,
  SplitButton,
  SplitButtonAction,
  SplitButtonSeparator,
  SplitButtonTrigger,
} from '@fed/vital-contract/react';

export function Actions() {
  return (
    <div className="flex items-center gap-3">
      <Button data-theme="primary">Save</Button>
      <SplitButton theme="primary" onAction={() => console.log('publish')}>
        <SplitButtonAction>Publish</SplitButtonAction>
        <SplitButtonSeparator />
        <SplitButtonTrigger />
      </SplitButton>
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
<vd-split-button theme="primary">
  <vd-split-button-action><button type="button">Publish</button></vd-split-button-action>
  <vd-split-button-separator></vd-split-button-separator>
  <vd-split-button-trigger><button type="button"></button></vd-split-button-trigger>
</vd-split-button>
```

## Verification

```bash
pnpm --filter @fed/vital-contract typecheck
pnpm --filter @fed/vital-contract test
```
