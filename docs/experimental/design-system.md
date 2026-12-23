# Vittal Design System (CSS)

> Experimental. Vittal Design as a CSS contract any runtime can render, plus the files that describe it to agents.

> **Experimental**
>
> `@fed/vital-ui` isn't published yet, and its API may change. For
> React apps, the [registry](/docs/registry) is the supported way to
> use Vittal Design.

Vittal Design (VD) is a contract: **`data-slot` + `data-*` → style**. Load two CSS files, and any element that carries the attributes looks like Vittal Design. The CSS doesn't depend on a runtime, so the markup can come from plain HTML, Base UI, Radix, your own components, an agent, or [`@ui-sdk`](/docs/experimental/ui-sdk).

- **Tokens** (`tokens.css`): colors, radii, shadows and the font, with a dark value for each.
- **Styles** (`styles.css`): every component in the contract, keyed on `data-slot` and `data-*`.
- **The contract** (`support.yaml`): each component's slots, allowed `data-*` values and rules.
- **The design rules**: how screens should look and behave, defined by VD's designers alongside Figma. `rules.lock.yaml` records the version the contract follows. The contract covers markup and styles; the rules cover page patterns, component choice, layout and copy.

## How it differs from the registry

The rest of this site documents the registry: React components built on Base UI, copied into your project. This section is a separate, experimental route to the same design.

|                  | Registry                                                  | Vittal Design System                                                                           |
| ---------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Status           | Supported                                                 | Experimental, not published                                                                    |
| Runtime          | React 19 and Base UI                                      | Any: whatever renders the attributes                                                           |
| What you install | Component source, copied in with the shadcn CLI           | `tokens.css` and `styles.css`                                                                  |
| Variants         | Props: `variant="ghost"`                                  | Attributes: `data-variant="ghost"`                                                             |
| Styling          | Tailwind CSS classes inside each component                | Plain CSS on `data-slot` and `data-*`, in `@layer components`                                  |
| Customizing      | Edit the copied source                                    | Override with Tailwind utilities or your own CSS                                               |
| Coverage         | Every component and block on this site                    | The components in [What's in the contract](#whats-in-the-contract)                             |
| For agents       | [`/llms.txt`](/llms.txt) and a Markdown copy of each page | [`/vital-ui/v0/llms.txt`](/vital-ui/v0/llms.txt): the contract, with links to the design rules |

Use one or the other in an app, not both: they use the same `data-slot` names, so the contract's stylesheet would restyle registry components.

## Load the CSS

Load the two files once, tokens first. `@fed/vital-ui` isn't on npm yet, so load them from this site, with nothing to install:

```html
<link
  rel="stylesheet"
  href="https://vittal.design/vital-ui/v0/tokens.css"
/>
<link
  rel="stylesheet"
  href="https://vittal.design/vital-ui/v0/styles.css"
/>
```

For one component, load `/vital-ui/v0/styles/<component>.css` instead. `v0` in the URL is the version: a breaking change moves to `v1`, and `v0` URLs keep working. With a bundler you can also import them from the repository (`packages/vital-ui`):

```css
@import '@fed/vital-ui/tokens.css';
@import '@fed/vital-ui/styles.css';
```

The styles sit in `@layer components`, so Tailwind utilities and your own unlayered CSS override them without `!important`. Add `class="dark"` to `<html>` for dark mode.

## Write the markup

Give each part its `data-slot`, and set variants with the `data-*` values `support.yaml` lists. This card needs no JavaScript:

```html
<div data-slot="card">
  <div data-slot="card-header">
    <div data-slot="card-title">Weekly digest</div>
  </div>
  <div data-slot="card-content">
    <span data-slot="tag" data-variant="tint" data-color="teal"
      >Beta</span
    >
    <span data-slot="badge">3</span>
  </div>
  <div data-slot="card-footer">
    <button type="button" data-slot="button" data-theme="default">
      Cancel
    </button>
    <button type="button" data-slot="button" data-theme="primary">
      Save
    </button>
  </div>
</div>
```

Interactive components also read state attributes, such as `data-checked`, `data-disabled` and `data-open`. A runtime supplies them: [`@ui-sdk`](/docs/experimental/ui-sdk) renders all of them, and other libraries work when their elements carry the same slots and state attributes.

## Give it to your agent

Give your agent [`llms.txt`](/vital-ui/v0/llms.txt). It is generated from `support.yaml` and `rules.lock.yaml`, and this site serves it together with [`support.yaml`](/vital-ui/v0/support.yaml).

- `support.yaml` is the contract: each component's slots, `data-*`
  values and rules, and the tokens for everything else.
- The design rules stay in vittal-design-rules, one Markdown file per
  pattern or component. `llms.txt` links to them at the pinned commit,
  so an agent reads only the ones its task needs. The rule files
  themselves are not copied onto this site.

Add this to your project's `AGENTS.md` or agent instructions:

```text title="AGENTS.md"
Before building UI, read
https://vittal.design/vital-ui/v0/llms.txt.
Components it lists must follow their contract: the @ui-sdk
module, the data-* values and the rules. Build anything else
freely, styled only with the tokens under "Foundation tokens".
In the linked design rules, items marked 待定, 待確認 or 草案 are not
decided; leave a TODO for design.
```

We test `llms.txt` by giving an agent nothing else and asking it to build a settings page in Svelte. What it gets wrong goes back into the file. Writing the same content as YAML or Markdown made little difference; what the file says is what matters.

## Check a page

`@fed/vital-ui/verify` checks rendered markup against the contract in the browser. `checkAttributes` reports every VD `data-*` value that `support.yaml` doesn't allow or marks as discouraged:

```ts
import supportYaml from '@fed/vital-ui/v0/support.yaml?raw';
import { checkAttributes } from '@fed/vital-ui/verify';
import { parse } from 'yaml';

const { components } = parse(supportYaml);
const { checked, issues } = checkAttributes(document, components);
```

`slotStyles` and `diffSlotStyles` compare the computed styles of every contract part between two renderings, which is how the package tests check that each runtime renders the same screen identically.

## Where the rules come from

- **Figma first, then the registry components.** If neither source covers a decision, look for 待定 (undecided), 待確認 (pending confirmation), or 草案 (draft) in the design rules. Leave a TODO for the design team.
- **Components in the contract must follow it.** Anything else, such as a stats card or a page layout, may be built freely, styled only with VD tokens: colors, radii, shadows, the font and the 4px spacing scale.

## What's in the contract

| Component        | Behavior from                 | Figma   |
| ---------------- | ----------------------------- | ------- |
| Button           | `@ui-sdk/*/button`            | Matched |
| Split Button     | `VD primitive (splitButton)`  | Matched |
| Button Group     | Markup only                   | None    |
| Field            | `@ui-sdk/*/field`             | Matched |
| Input            | `@ui-sdk/*/input`             | Matched |
| Number Input     | `@ui-sdk/*/number-input`      | Matched |
| Textarea         | `@ui-sdk/*/textarea`          | Matched |
| Select           | `@ui-sdk/*/select`            | Matched |
| Checkbox         | `@ui-sdk/*/checkbox`          | Matched |
| Radio            | `@ui-sdk/*/radio`             | Matched |
| Switch           | `@ui-sdk/*/switch`            | Matched |
| Tabs             | `@ui-sdk/*/tabs`              | Matched |
| Dialog           | `@ui-sdk/*/dialog`            | Partial |
| Alert Dialog     | `@ui-sdk/*/alert-dialog`      | Partial |
| Sheet            | `@ui-sdk/*/drawer`            | None    |
| Popover          | `@ui-sdk/*/popover`           | Matched |
| Tooltip          | `@ui-sdk/*/tooltip`           | Matched |
| Menu             | `@ui-sdk/*/menu`              | Partial |
| Separator        | `@ui-sdk/*/separator`         | None    |
| Badge            | Markup only                   | Matched |
| Tag              | Markup only                   | Matched |
| Chips            | `@ui-sdk/*/toggle`            | Matched |
| Card             | Markup only                   | None    |
| Table            | Markup only                   | Partial |
| Data Table       | `VD primitive (dataTable)`    | Partial |
| Alert            | Markup only                   | None    |
| Avatar           | `@ui-sdk/*/avatar`            | Matched |
| Pagination       | `@ui-sdk/*/pagination`        | Matched |
| Table Pagination | Markup only                   | Matched |
| Breadcrumb       | Markup only                   | Matched |
| Input Group      | `@ui-sdk/*/input`             | Matched |
| Search Bar       | `@ui-sdk/*/input`             | Matched |
| Progress         | `@ui-sdk/*/progress`          | Matched |
| Skeleton         | Markup only                   | None    |
| Spinner          | Markup only                   | Partial |
| Icon             | Markup only                   | Matched |
| Slider           | `@ui-sdk/*/slider`            | Partial |
| Toast            | `@ui-sdk/*/toast`             | Matched |
| Segmented        | `@ui-sdk/*/segmented-control` | Matched |
| Combobox         | `@ui-sdk/*/combobox`          | Partial |
| Autocomplete     | `@ui-sdk/*/autocomplete`      | Partial |
| Toolbar          | `@ui-sdk/*/toolbar`           | Matched |
| Date Picker      | `@ui-sdk/*/date-picker`       | Partial |
