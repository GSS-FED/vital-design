---
name: use-vital-design
description: "Installs and composes React UI from the Vital Design (Vittal Design) v2 registry (@vital-design on vittal.design). Use when adding @vital-design components or blocks, building screens or forms with Vital Design primitives, or migrating an existing React or Bootstrap app to Vital Design. Do not use when authoring components inside the @fed/vital-design source repository."
allowed-tools: Read, Write, Edit, Bash
---

# Use Vital Design

Guide for assembling Vital Design in a **consumer** app (copied registry components, not the library source tree). To bring an app's existing VD files up to the current registry, use [upgrade-vital-design](../upgrade-vital-design/SKILL.md).

## Invariants

1. **Consumer imports.** Import each primitive, block, and icon via named export from the exact file the CLI wrote (typically `@/components/ui/Button`, `@/components/icons/MagnifyingGlassIcon`, `@/blocks/sidebar-cloud-01/app-sidebar`). Never use default imports or icon barrel imports.

   ```typescript
   import { MagnifyingGlassIcon } from '@/components/icons/MagnifyingGlassIcon';
   import { Button } from '@/components/ui/Button';
   ```

2. **Icon slots & sizing.** Icons and `<Spinner />` are `Button` / `LinkButton` / `SplitButton` children marked with `data-icon="inline-start"` or `data-icon="inline-end"`. Never pass `color`, `opacity`, or `fillOpacity` props to icons; style with Tailwind `size-*` and `text-*`.

   ```tsx
   <Button>
     <MagnifyingGlassIcon data-icon="inline-start" />
     Search
   </Button>
   ```

3. **Token color & Button props.** Layout/chrome uses token utilities (`bg-primary-500`, `text-grayscale-opacity-900`, `border-grayscale-opacity-200`) merged with `cn(...)`. `Button` / `LinkButton` / `SplitButton` color is `theme` (`'primary' | 'default' | 'success' | 'info' | 'warning' | 'alarm' | 'dangerous'`), `variant` is `'default' | 'text' | 'ghost'` (`text` and `ghost` do not accept `dangerous`; use `alarm`), and `size` is `'md' | 'lg' | 'icon-md' | 'icon-lg'`. Ghost without `theme` is primary; pass `theme="default"` for a quiet neutral action.

   Dark mode uses the same custom properties. Put `class="dark"` on `<html>` (`next-themes` `attribute="class"`). Do not switch these tokens with `prefers-color-scheme`. Reinstall `@vital-design/vital-theme` to pick up `cssVars.dark`. Paper surfaces use `bg-background`. `bg-white`, `text-white`, and opacity forms such as `bg-white/80` stay white.

## Workflow

### 1. Host

The app must be a shadcn consumer of this registry:

- `components.json` has `"@vital-design": "https://vittal.design/r/{name}.json"`
- The global CSS file the app loads starts with `@import 'tailwindcss';` and `@import 'tw-animate-css';`
- Bundler resolves `@/` to the source root

If any are missing, establish the host in this order. Match the bundler and CSS path the app already uses. A Vite plugin plus `src/index.css` is only the Vite shape.

1. Install Tailwind with the package manager matching the lockfile. `tw-animate-css` must be installed here so the CSS import resolves before the first registry add (`vital-theme` depends on it too).

   | Lockfile                  | shadcn runner              |
   | ------------------------- | -------------------------- |
   | `bun.lock` or `bun.lockb` | `bunx --bun shadcn@latest` |
   | `pnpm-lock.yaml`          | `pnpm dlx shadcn@latest`   |
   | `yarn.lock`               | `yarn dlx shadcn@latest`   |
   | `package-lock.json`       | `npx shadcn@latest`        |

   Vite (`vite.config.ts`):

   | Lockfile                  | Install                                                            |
   | ------------------------- | ------------------------------------------------------------------ |
   | `bun.lock` or `bun.lockb` | `bun add -D tailwindcss @tailwindcss/vite tw-animate-css`          |
   | `pnpm-lock.yaml`          | `pnpm add -D tailwindcss @tailwindcss/vite tw-animate-css`         |
   | `yarn.lock`               | `yarn add -D tailwindcss @tailwindcss/vite tw-animate-css`         |
   | `package-lock.json`       | `npm install -D tailwindcss @tailwindcss/vite tw-animate-css`      |

   Add the plugin and an OS-independent `@/` alias (`fileURLToPath` avoids POSIX path assumptions in Node and Bun ESM configs):

   ```ts
   import tailwindcss from '@tailwindcss/vite';
   import { URL, fileURLToPath } from 'node:url';

   // plugins: [tailwindcss(), react()]
   // resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } }
   ```

   PostCSS (Next.js and other PostCSS apps) — do not install `@tailwindcss/vite`:

   | Lockfile                  | Install                                                               |
   | ------------------------- | --------------------------------------------------------------------- |
   | `bun.lock` or `bun.lockb` | `bun add -D tailwindcss @tailwindcss/postcss tw-animate-css`          |
   | `pnpm-lock.yaml`          | `pnpm add -D tailwindcss @tailwindcss/postcss tw-animate-css`         |
   | `yarn.lock`               | `yarn add -D tailwindcss @tailwindcss/postcss tw-animate-css`         |
   | `package-lock.json`       | `npm install -D tailwindcss @tailwindcss/postcss tw-animate-css`      |

   ```js
   // postcss.config.js (or .cjs / .mjs, matching the project)
   export default {
     plugins: {
       '@tailwindcss/postcss': {},
     },
   };
   ```

   If `@/` does not already resolve, add `paths` without `baseUrl` (deprecated since TS 6). Point the target at the source root (`./src/*`, `./app/*`, or `./*`):

   ```json
   { "compilerOptions": { "paths": { "@/*": ["./src/*"] } } }
   ```

   Put that block in every tsconfig the tools actually read:

   - The config that includes the source. On the current Vite template that is `tsconfig.app.json`. `tsc -b` typechecks `src` from there, and `paths` on a solution file are not applied to it.
   - The root `tsconfig.json` as well when it is only a solution file (`"files": []` and `references`). The shadcn CLI resolves `@/` from that file. Paths only in `tsconfig.app.json` make it write `Button.tsx` into a literal `@/components/ui/` directory instead of `src/components/ui/`.
   - A project whose single tsconfig already includes the source (typical Next.js) needs the block only in that file.

   The Vite `resolve.alias` above stays either way: it is what the dev server and the production bundle use.

2. In the global CSS file the app entry already imports, replace any competing framework import with the two lines below, then remove that framework's package (e.g. `bun remove bootstrap bootstrap-icons`). Do not add a second stylesheet. Also delete layout rules the starter left in that same file, such as a Vite template's `#root` width, centered text, and large `h1`. Those are not a framework import, and leaving them fights the recipe. Overlay components (`Dialog`, `DropdownMenu`, `Select`, `Popover`, `Combobox`, `Tooltip`) use `animate-in` / `fade-in` / `zoom-in` from `tw-animate-css`.

   ```css
   @import 'tailwindcss';
   @import 'tw-animate-css';
   ```

3. Write `components.json` by hand, which keeps the run non-interactive. Set `tailwind.css` to the file from step 2. shadcn writes theme tokens into that path; a file the app never loads leaves every token utility unset. Vite apps that import `src/index.css` use that path. Next.js App Router uses `app/globals.css`.

   ```json
   {
     "$schema": "https://ui.shadcn.com/schema.json",
     "style": "default",
     "rsc": false,
     "tsx": true,
     "tailwind": {
       "config": "",
       "css": "src/index.css",
       "baseColor": "slate",
       "cssVariables": true
     },
     "aliases": {
       "components": "@/components",
       "utils": "@/lib/utils",
       "ui": "@/components/ui",
       "lib": "@/lib",
       "hooks": "@/hooks"
     },
     "registries": {
       "@vital-design": {
         "url": "https://vittal.design/r/{name}.json",
         "style": "default"
       }
     }
   }
   ```

   Replace `"css"` before saving. The value above is for a Vite app that imports `src/index.css`. Next.js App Router uses `app/globals.css`.

4. Let the first registry `add` create `src/lib/utils.ts` when it is missing. Re-read it: the registry copy exports `cn` and can differ from a hand-written `clsx` / `tailwind-merge` helper. Leave an existing `utils.ts` in place unless you mean to replace it (see Provision).

**Done when**: `components.json` has the `@vital-design` registry, `tailwind.css` is the stylesheet the app loads and that file begins with both imports and no longer has the starter layout rules, the bundler plugin matches Vite or PostCSS, `@/` resolves from the source root for both the typechecker and the shadcn CLI, and the first add writes `@/lib/utils` under the source root rather than a literal `@/` directory.

### 2. Recipe

Match the request to [composition-guide.md](./composition-guide.md). For props, slots, or variants the guide does not list, fetch `https://vittal.design/r/{name}.json` (source of truth). The HTML doc page is client-rendered and often empty over plain HTTP; use a browser only for rendered examples.

The icon set is small (a few dozen glyphs), so list what is published before mapping any icon, instead of guessing names from another icon library:

```bash
curl -s https://vittal.design/r/registry.json | python3 -c "import json,sys; print(' '.join(i['name'] for i in json.load(sys.stdin)['items']))"
```

Map each old glyph to a listed name (dismiss is `icon-xmark`, reveal is `icon-eye` / `icon-eye-slash`). A glyph with no match becomes a text label or CSS shape inside the Vital component.

When restyling an app built on Bootstrap, also read [migrating-from-bootstrap.md](./migrating-from-bootstrap.md).

**Done when**: recipe is named and every required primitive and icon is listed.

### 3. Provision

Install missing primitives with the shadcn runner from the Host table:

```bash
<runner> add --yes @vital-design/<name> [@vital-design/<name> …]
```

`--yes` skips the confirmation prompt and leaves existing files unchanged. The `@vital-design/` prefix is required so `registryDependencies` resolve.

Do not pass `--overwrite` on a normal add. It rewrites every differing file in the install set, including dependencies (a customized `Button.tsx` is replaced when a later add pulls `button` in). On a case-insensitive volume, `components/ui/Button.tsx` is the same file as an existing shadcn `button.tsx`.

If a registry-owned `src/lib/utils.ts` is what blocks a non-interactive add, rerun that one command with `--overwrite`, then restore every other previously existing file from version control before continuing.

After `add`, re-read every generated import. If generated code names a missing icon path, provision that icon from the registry, correct the import to its consumer path, and report the registry mismatch upstream.

A registry add can append Vital's `@theme inline` token definitions after existing CSS, so an earlier `@apply bg-grayscale-…` fails because Tailwind has not yet seen that utility. Keep token-dependent `@apply` after the tokens, or use the CSS variable in early global rules (`background: var(--grayscale-100)`).

**Done when**: every listed primitive file exists in the consumer tree.

### 4. Assemble

- Named export: `export function <BlockName>(props: <BlockName>Props)`
- `className?: string` passed through `cn(...)`
- Callbacks optional (`onSearch?: (query: string) => void`)
- Layout classes from the recipe

**Navigation links** stay links. A text link is the router `<Link>` with token utilities. A button-styled link is `LinkButton` from `@/components/ui/Button`:

```tsx
<LinkButton variant="text" render={<Link href="/settings" />}>
  Settings
</LinkButton>
```

`Button` with `nativeButton={false} render={<Link href="…" />}` adds `role="button"` and drops the link role. Do not use it for navigation.

**Triggers use `render`, not `asChild`.** Pass the visible control to `DialogTrigger`, `DropdownMenuTrigger`, `PopoverTrigger`, `TooltipTrigger`, `SheetTrigger`, and `CollapsibleTrigger` through `render`:

```tsx
<DropdownMenuTrigger
  render={
    <Button variant="ghost" theme="default">
      EN
    </Button>
  }
/>
```

**Action with a menu** (split button): pass `<DropdownMenuTrigger />` to `SplitButton`'s `splitRender`. Only the chevron opens the menu. Do not wrap the whole `SplitButton` in `DropdownMenuTrigger render`:

```tsx
<DropdownMenu>
  <SplitButton
    onClick={markAllDone}
    splitRender={<DropdownMenuTrigger />}
    splitLabel="More bulk actions"
  >
    Mark all done
  </SplitButton>
  <DropdownMenuContent align="end">
    <DropdownMenuItem onClick={clearCompleted}>
      Clear completed
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

**Selection vs. action menus**:
- **`Select`** takes `items` (`{ label, value }[]`) so the closed trigger shows the selected label rather than the raw value.
- **`Combobox`** is a searchable input picker for single or multi-select values; **`Autocomplete`** is a free-form text input with filtered suggestions.
- **`DropdownMenuItem`** closes on pick (use for commands). `DropdownMenuRadioItem` / `CheckboxItem` stay open; for bound form values use `Select` or `Combobox`.

**Form & control callbacks**:
- **`Input` and `Textarea`** forward the DOM change event to `onChange`.
- **`PasswordInput` and `SearchBar`** call `onChange` with `(value: string)` (not a DOM event); `SearchBar` also fires `onSearch?: (value: string) => void` on Enter or icon click.
- **`NumberInput`** uses `value` (`number | null`) and `onValueChange` (`(value: number | null, eventDetails) => void`).
- **`Checkbox` and `Switch`** are controlled with `checked` (`boolean`) and `onCheckedChange` (`(checked: boolean) => void`). On `Checkbox`, mixed state is a separate `indeterminate` (`boolean`) prop (`aria-checked="mixed"`); do not pass `'indeterminate'` as `checked`.

```tsx
<Checkbox
  checked={allSelected}
  indeterminate={someSelected && !allSelected}
  onCheckedChange={(checked) => setFieldValue('done', checked)}
/>
```

**Done when**: a fully typed component file is in the project directory and compiles.

### 5. Verify

Re-read every file this run created or edited against Invariants 1–3. Run the production build before the test suite: it validates generated imports, Tailwind compilation, and strictly-typed i18n keys for new copy that unit tests may not load. Then update any tests whose contracts moved.

**Done when**: each invariant holds, the production build succeeds, and the test suite passes.

## Pointers

- Recipes and registry ids: [composition-guide.md](./composition-guide.md)
- Bootstrap migration: [migrating-from-bootstrap.md](./migrating-from-bootstrap.md)
- Catalog: `https://vittal.design/llms.txt`
- Registry manifest: `https://vittal.design/r/registry.json`
- Item source/API: `https://vittal.design/r/{name}.json`
- Rendered docs (browser): `https://vittal.design/docs/components/{name}`
- Tailwind setup: `https://vittal.design/docs/getting-started/tailwind-setup`
