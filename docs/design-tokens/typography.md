# Typography

> Font family, type scale, weights, and text style conventions used across Vittal Design.

## Font Family

Vittal Design ships a single sans-serif stack via the `--font-sans`
CSS variable, registered as the Tailwind `font-sans` token.

```css
--font-sans: 'Roboto Variable', 'Noto Sans TC Variable', Roboto,
  'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif;
```

The stack prioritises:

1. **Roboto Variable** — Latin / UI text, from `@fontsource-variable/roboto`
2. **Noto Sans TC Variable** — Traditional Chinese, from
   `@fontsource-variable/noto-sans-tc`
3. **Roboto** / **Noto Sans TC** — the same fonts if the project loads the
   static versions instead
4. **PingFang TC** / **Microsoft JhengHei** — system fallbacks when no font
   is loaded

The `vital-design-base` preset installs and imports both fontsource
packages. In an existing project, add them with the registry items, or
install the packages and import them in your global CSS:

```bash
npx shadcn@latest add @vital-design/font-roboto @vital-design/font-noto-sans-tc
```

See [Tailwind setup › Fonts](/docs/getting-started/tailwind-setup#fonts) for
Next.js, where `next/font` does not match these family names.

```html
<p class="font-sans">Vittal Design 元件庫</p>
```

Vittal Design 元件庫 — Roboto, 你好, 1234567890

## Type Scale

The theme ships the Figma type scale as Tailwind font-size tokens. Each
utility sets the font size and its line height. Set the weight
separately with a `font-*` utility, as listed below.

| Utility          | Figma style | Size / line height (px) | Weight                         | Use                                 |
| ---------------- | ----------- | ----------------------- | ------------------------------ | ----------------------------------- |
| `text-h1`        | H1          | 24 / 32                 | `font-bold`                    | Page title                          |
| `text-h2`        | H2          | 20 / 32                 | `font-medium`                  | Section title                       |
| `text-h3`        | H3          | 16 / 24                 | `font-medium` or `font-normal` | Card and subsection title           |
| `text-body`      | Body        | 14 / 20                 | `font-medium` or `font-normal` | Body text, table cells, form values |
| `text-caption-1` | Caption 1   | 13 / 20                 | `font-normal`                  | Secondary descriptions              |
| `text-caption-2` | Caption 2   | 12 / 16                 | `font-normal`                  | Labels, metadata, badges            |

text-h1 Customer list

text-h2 Basic information

text-h3 Contact person

text-body Orders placed in the last 30 days.

text-caption-1 Updated 5 minutes ago

text-caption-2 ID 20261130

```html
<h1 class="text-h1 font-bold">Customer list</h1>
<p class="text-body text-grayscale-opacity-800">…</p>
```

- Use these utilities for the text you write on pages. Tailwind's
  default scale matches only four of the six levels: `text-xl` has a
  28px line height instead of 32px, and there is no 13px size.
  Components keep their own internal sizes, such as `text-sm`.
- Sizes that are not on the scale move to a level instead of adding a
  new one: 11px becomes `text-caption-2`; 18px becomes `text-h3` or
  `text-h2`, and 22px becomes `text-h2` or `text-h1`, depending on the
  text's level on the page.
- The `cn()` in the `utils` registry item knows these six names, so
  `cn('text-body', 'text-grayscale-opacity-700')` keeps both classes.
  If you use your own `cn`, add them to its `font-size` class group;
  otherwise it reads them as colors and drops one.

## Weights

UI text uses Regular and Medium. Bold is only for the page title
(`text-h1`). There is no SemiBold in the design.

font-normal Regular — body text, captions

font-medium Medium — section titles, emphasized text

font-bold Bold — page title only

```html
<p class="font-normal">Body text</p>
<p class="font-medium">Section titles and emphasized text</p>
<h1 class="text-h1 font-bold">Page title</h1>
```

## Text Color

Vittal Design's grayscale palette uses progressive transparency, so
the same text token reads consistently on light and tinted
backgrounds. Use the semantic `--text-*` tokens for intent, or pick
a grayscale step directly when you need exact contrast control.

| Usage            | Semantic                      | Grayscale step               |
| ---------------- | ----------------------------- | ---------------------------- |
| Primary content  | `text-(--foreground)`         | `text-grayscale-opacity-900` |
| Body / paragraph | —                             | `text-grayscale-opacity-800` |
| Secondary text   | `text-(--muted-foreground)`   | `text-grayscale-opacity-700` |
| Muted text       | `text-(--text-tertiary)`      | `text-grayscale-opacity-600` |
| Placeholder      | `text-(--text-disabled)`      | `text-grayscale-opacity-400` |
| On accent bg     | `text-(--primary-foreground)` | —                            |

Primary — grayscale-opacity-900

Body — grayscale-opacity-800

Secondary — grayscale-opacity-700

Muted — grayscale-opacity-600

Placeholder — grayscale-opacity-400

## Inline Elements

### Code

Use var(--primary-500) inside CSS or the matching Tailwind utility in markup.

### Link

Read the [tailwind setup guide](/docs/getting-started/tailwind-setup) before scaffolding a new app.
