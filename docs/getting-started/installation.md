# Installation

> Install Vittal Design in your React project.

- [Start a new project](#start-a-new-project)
- [Add to an existing project](#add-to-an-existing-project)

## Prerequisites

- New Vite projects require Node.js `^20.19.0 || >=22.12.0`. For existing projects, check the Node.js requirements of your build tools and the shadcn CLI.
- React 19
- Tailwind CSS 4

## Start a new project

Run this command to create a Vite + React project with Vittal Design configured.

```bash
npx shadcn@latest init --template vite --name my-app \
  --preset https://vittal.design/r/vital-design-base.json
```

The preset adds the theme, `cn`, icons, and the Roboto and Noto Sans TC variable fonts. It also declares the `@vital-design` registry in `components.json`.

For tooling, it includes the [design lint](/docs/getting-started/design-lint) config (`vital-design.lint.json` and `.oxlintrc.json`) so you can run `npx oxlint` right away. It also installs `use-vital-design` and `upgrade-vital-design` in `.agents/skills/`, plus [`vd-doctor`](/docs/getting-started/vd-doctor) to check your setup.

The following commands apply only to new projects created with `vital-design-base`. If you used `vital-design-app`, follow the [React Starter](/docs/getting-started/starter-react) instructions instead.

The shadcn template creates `src/components/ui/button.tsx` and imports it in the sample `App.tsx`. Delete the template button, install `@vital-design/button`, and update the sample import to match Vittal Design's `Button.tsx` casing. Run these commands after the initializer finishes:

```bash
cd my-app &&
  rm src/components/ui/button.tsx &&
  npx shadcn@latest add @vital-design/button &&
  sed -i.bak 's|@/components/ui/button|@/components/ui/Button|' src/App.tsx &&
  rm src/App.tsx.bak
```

The two Button filenames differ only in case, which can cause TypeScript errors or overwrite a file on case-insensitive file systems.

Add `npx oxlint` to your `lint` script and CI; see [Design Lint](/docs/getting-started/design-lint).

## Add to an existing project

If your project has no `components.json`, run this command once from the project root.

```bash
npx shadcn@latest init
```

When prompted, configure the paths to match your project structure (CSS file, component aliases, etc.). See the [shadcn documentation](https://ui.shadcn.com/docs/installation) for framework-specific setup.

Then declare the Vittal Design registry in `components.json` so the CLI can resolve `@vital-design/` dependencies:

```json title="components.json"
{
  "registries": {
    "@vital-design": "https://vittal.design/r/{name}.json"
  }
}
```

> **Recommended path:** For new projects and newly added components, use the Vittal Design registry. This is the primary delivery channel for the current `src-v2/` component layer.

## Install via shadcn CLI (Recommended)

Install individual components directly into your project using the shadcn CLI. Components are copied into your codebase so you have full ownership.

```bash
npx shadcn@latest add @vital-design/<component-name>
```

For example, to add the Button component:

```bash
npx shadcn@latest add @vital-design/button
```

> The `@vital-design/<name>` alias is recommended because it also resolves `@vital-design/*` dependencies declared by registry items. Newly added components may be available only through the registry.

See the [Registry](/docs/registry) page for the full list of available components.

## Install as npm Package (Legacy Compatibility)

If you are maintaining an existing project that already depends on the published package, you can continue installing the full library as a package:

```bash
# pnpm
pnpm add @fed/vital-design

# npm
npm install @fed/vital-design

# yarn
yarn add @fed/vital-design
```

> **Legacy compatibility:** The npm package remains supported for existing consumers, but it is not the primary delivery channel for new components. If you need the latest additions, use the registry path above.
>
> **Boundary note:** The npm package targets the legacy `src/` distribution. It does not expose registry-only `src-v2/` files such as the Tailwind theme stylesheet.
>
> **Note:** The npm package is published to a private GitLab registry. Make sure your `.npmrc` is configured to authenticate with `https://git.gss.com.tw/api/v4/projects/5615/packages/npm/`.

## Peer Dependencies

Vittal Design requires the following peer dependencies:

```bash
pnpm add react react-dom
```

If you use the legacy npm package flow, also install `styled-components` because the published `src/` distribution still depends on it:

```bash
pnpm add styled-components
```

Most frameworks already include `react` and `react-dom`, but verify they are present in your app before using Vittal Design.
