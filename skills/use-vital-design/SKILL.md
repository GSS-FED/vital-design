---
name: use-vital-design
description: 'Starts React projects on and composes UI from the Vittal Design v2 registry (@vital-design on vittal.design). Use when creating a new Vittal Design project, adding @vital-design components or blocks, or building screens or forms with Vittal Design primitives. Do not use for moving an app from another UI library (use migrate-to-vital-design), upgrading an existing install (use upgrade-vital-design), or authoring components inside the @fed/vital-design source repository.'
allowed-tools: Read, Write, Edit, Bash
---

# Use Vittal Design

Guide for assembling Vittal Design in a **consumer** app (copied registry components, not the library source tree). This is the main skill; pick the workflow first:

| The task                                                                                                                                      | Use                                                                                                                     |
| --------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| New project, new screen, or adding components                                                                                                 | This skill                                                                                                              |
| The user asks to upgrade or sync the app's existing VD files                                                                                  | [upgrade-vital-design](../upgrade-vital-design/SKILL.md). Do not reinstall VD files on your own while doing other work. |
| The app is built on Bootstrap, another UI library, the legacy `@fed/vital-design` package, or its own components, and the user wants it on VD | `migrate-to-vital-design`, which is not installed by default                                                            |

When you find the last case, stop and ask the user whether to install the migration skill. Do not convert the app's existing screens with this skill. If they agree, install it with the runner from the Host table and load it:

```bash
npx shadcn@latest add @vital-design/migrate-to-vital-design
```

**This skill covers how to install and use components, not what screens should look like.** Layouts, which button is primary and where it goes, dialog vs. sheet vs. page, empty and error states, and copy come from the design rules in [vittal-design-rules](https://git.gss.com.tw/FED/vittal-design-rules) and its own skill. When the two disagree, the rules decide how a screen looks and is laid out; this skill decides how a component is installed and called. The rules repository is internal: if you cannot read it, keep installing and composing components, and say in your report which layout decisions were made without the rules.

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

### 0. New project

Starting from nothing, create the project with the preset instead of building the host by hand. It sets up `components.json`, the theme, `cn`, icons, the Roboto and Noto Sans TC fonts, the design lint (`vital-design.lint.json` and `.oxlintrc.json`), and these skills:

```bash
npx shadcn@latest init --template vite --name my-app \
  --preset https://vittal.design/r/vital-design-base.json &&
  cd my-app &&
  rm src/components/ui/button.tsx &&
  npx shadcn@latest add @vital-design/button &&
  sed -i.bak 's|@/components/ui/button|@/components/ui/Button|' src/App.tsx &&
  rm src/App.tsx.bak
```

Run this sequence only for a new `vital-design-base` project. It replaces the template's `button.tsx` with VD's `Button.tsx` and updates the demo import in `src/App.tsx` to match the filename exactly. Run `npm run build` from `my-app` to verify the setup.

For a product app that already follows the rules layouts, use the `vital-design-app` preset instead (`vital-design-base` plus `starter-react`): shell, list, detail, form, settings, and error pages, plus `PageHeader`, `StatusTag`, `EmptyState`, and similar product components in `src/components/`. Those are the app's own code; edit them.

```bash
npx shadcn@latest init --template vite --name my-app \
  --preset https://vittal.design/r/vital-design-app.json
cd my-app/src/components/ui
if ls | grep -qx Button.tsx; then rm button.tsx
else mv button.tsx button.tmp.tsx && mv button.tmp.tsx Button.tsx; fi
cd -
```

This preset installs VD's `Button.tsx`. Do not `rm button.tsx` here: on a case-insensitive file system (macOS, Windows) the two names are one file, which has VD's content but keeps the name `button.tsx`, and `rm` deletes VD's Button. The lines above delete the template's file only when there really are two files, and otherwise rename the one file in two steps.

Then add `npx oxlint` to the `lint` script and CI, run `node scripts/vd-doctor.mjs` (the preset installs it) and fix what it reports, and skip to Recipe.

### 1. Host

For an existing app, it must be a shadcn consumer of this registry:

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

   | Lockfile                  | Install                                                       |
   | ------------------------- | ------------------------------------------------------------- |
   | `bun.lock` or `bun.lockb` | `bun add -D tailwindcss @tailwindcss/vite tw-animate-css`     |
   | `pnpm-lock.yaml`          | `pnpm add -D tailwindcss @tailwindcss/vite tw-animate-css`    |
   | `yarn.lock`               | `yarn add -D tailwindcss @tailwindcss/vite tw-animate-css`    |
   | `package-lock.json`       | `npm install -D tailwindcss @tailwindcss/vite tw-animate-css` |

   Add the plugin and an OS-independent `@/` alias (`fileURLToPath` avoids POSIX path assumptions in Node and Bun ESM configs):

   ```ts
   import tailwindcss from '@tailwindcss/vite';
   import { URL, fileURLToPath } from 'node:url';

   // plugins: [tailwindcss(), react()]
   // resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } }
   ```

   PostCSS (Next.js and other PostCSS apps) — do not install `@tailwindcss/vite`:

   | Lockfile                  | Install                                                          |
   | ------------------------- | ---------------------------------------------------------------- |
   | `bun.lock` or `bun.lockb` | `bun add -D tailwindcss @tailwindcss/postcss tw-animate-css`     |
   | `pnpm-lock.yaml`          | `pnpm add -D tailwindcss @tailwindcss/postcss tw-animate-css`    |
   | `yarn.lock`               | `yarn add -D tailwindcss @tailwindcss/postcss tw-animate-css`    |
   | `package-lock.json`       | `npm install -D tailwindcss @tailwindcss/postcss tw-animate-css` |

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

**Pick the layout first.** For a new screen, load the vittal-design-rules skill and follow it to choose the page pattern, containers, and primary action. If the project does not have it, say so in your report and suggest installing it; do not invent layout rules. Then map the rules' concepts to components:

| Rules concept                  | Component                                                                        |
| ------------------------------ | -------------------------------------------------------------------------------- |
| App shell, sidebar             | `sidebar-cloud-*` block, or `src/components/layout/` from `starter-react`        |
| Page header, "‹ list name"     | `PageHeader` from `starter-react`                                                |
| Status tag (color from data)   | `StatusTag` from `starter-react` (wraps `Tag`)                                   |
| Empty state                    | `EmptyState` from `starter-react`                                                |
| Confirmation                   | `AlertDialog` (`ConfirmAlert` in `starter-react`)                                |
| Unsaved-changes guard          | `UnsavedDialog` + `useUnsavedGuard` from `starter-react`                         |
| List table                     | `data-table` block, or `ListDataTable` from `starter-react` for external filters |
| Table footer                   | `table-pagination` block                                                         |
| Dialog 360 / 600 / 800 / 1200  | `DialogContent size="small" / "medium" / "large" / "max"`                        |
| Short feedback / inline notice | `Toast` / `Alert`                                                                |

Components marked `starter-react` are not separate registry items yet. Without `starter-react`, build them from the listed primitives and note it in your report.

Match the request to [references/composition-guide.md](./references/composition-guide.md). For props, slots, or variants the guide does not list, fetch `https://vittal.design/r/{name}.json` (source of truth). The HTML doc page is client-rendered and often empty over plain HTTP; use a browser only for rendered examples.

The icon set is small (a few dozen glyphs), so list what is published before mapping any icon, instead of guessing names from another icon library:

```bash
curl -s https://vittal.design/r/registry.json | python3 -c "import json,sys; print(' '.join(i['name'] for i in json.load(sys.stdin)['items']))"
```

Map each old glyph to a listed name (dismiss is `icon-xmark`, reveal is `icon-eye` / `icon-eye-slash`). A glyph with no match becomes a text label or CSS shape inside the Vittal Design component.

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

A registry add can append Vittal Design's `@theme inline` token definitions after existing CSS, so an earlier `@apply bg-grayscale-…` fails because Tailwind has not yet seen that utility. Keep token-dependent `@apply` after the tokens, or use the CSS variable in early global rules (`background: var(--grayscale-100)`).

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

**Compiles but renders wrong** (check these when you touch the component):

- **Dialog ✕**: `DialogPopup` / `DialogContent` draws its own ✕. Set `closeLabel` in the app's language (`closeLabel="關閉"`); do not add another `<DialogClose />` in `DialogHeader`. The footer cancel is `<DialogClose render={<Button variant="default" theme="default">取消</Button>} />`.
- **Dialog in a scaled container**: a parent with `transform: scale()` misplaces it; pass `container` to `DialogPortal` or move it out.
- **`DropdownMenuLabel`** must sit inside `DropdownMenuGroup`, or Base UI throws `MenuGroupContext is missing`.
- **`Toast`** does not render on its own: put `ToastProvider` (it renders the toaster) at the app root and push with `toastManager.add(...)`.
- **Sidebar account button**: in a copied `sidebar-cloud` block, a wrapper `<span>` around the avatar needs `data-slot="avatar"`, or collapsing the sidebar hides it.
- **A button that switches between `type="button"` and `type="submit"`** in the same spot: give each its own `key`. Otherwise React reuses the DOM node and the click that swaps it submits the form.
- **Disabled button with a tooltip**: a disabled `<button>` gets no pointer or focus events. Wrap it in a focusable `<span>` as the `TooltipTrigger` (`DisabledTooltip` in `starter-react`).
- **Old `cn`**: a `utils.ts` without `createCn` drops `text-h1`…`text-caption-2` when a text color follows. Reinstall `@vital-design/utils`.

**Done when**: a fully typed component file is in the project directory and compiles.

### 5. Verify

Re-read every file this run created or edited against Invariants 1–3. Run `npx oxlint` (design lint) and fix every error. Run `node scripts/vd-doctor.mjs` and fix every error; it checks the setup (registry URL, theme tokens, fonts, lint, dependency versions) and installed VD files that differ from the registry. Without the script, install it with `npx shadcn@latest add @vital-design/vd-doctor`. Run the production build before the test suite: it validates generated imports, Tailwind compilation, and strictly-typed i18n keys for new copy that unit tests may not load. Then update any tests whose contracts moved.

**Done when**: each invariant holds, the production build succeeds, and the test suite passes.

## Pointers

- Recipes and registry ids: [references/composition-guide.md](./references/composition-guide.md)
- Starter app: `https://vittal.design/docs/getting-started/starter-react`
- Catalog: `https://vittal.design/llms.txt`
- Registry manifest: `https://vittal.design/r/registry.json`
- Item source/API: `https://vittal.design/r/{name}.json`
- Rendered docs (browser): `https://vittal.design/docs/components/{name}`
- Tailwind setup: `https://vittal.design/docs/getting-started/tailwind-setup`
