# Installation

> Install Vittal Design in your React project.

## Prerequisites

- New Vite projects require Node.js `^20.19.0 || >=22.12.0`. For existing projects, check the Node.js requirements of your build tools and the shadcn CLI.
- React 19
- Tailwind CSS 4

## Start a new project

One command creates a Vite + React project with Vittal Design set up: the theme, `cn`, icons, the Roboto and Noto Sans TC variable fonts, and the [design lint](/docs/getting-started/design-lint) (`vital-design.lint.json` and `.oxlintrc.json`, so `npx oxlint` works right away), plus the `use-vital-design` and `upgrade-vital-design` agent skills in `.agents/skills/` and [`vd-doctor`](/docs/getting-started/vd-doctor), which checks the setup. It also declares the `@vital-design` registry in `components.json`.

```bash
npx shadcn@latest init --template vite --name my-app \
  --preset https://vittal.design/r/vital-design-base.json
```

To start with a sample app that follows the vd-rules layouts, see [React Starter](/docs/getting-started/starter-react).

The template also adds shadcn's own `src/components/ui/button.tsx` and a demo `App.tsx` that uses it. Delete that file and install `@vital-design/button` instead: it differs from Vittal Design's `Button.tsx` only in case, which `tsc` rejects and which overwrites it on macOS.

Add `npx oxlint` to your `lint` script and CI; see [Design Lint](/docs/getting-started/design-lint).

## Add to an existing project

Before installing components, your project needs a `components.json` configuration file. Run the initializer once:

```bash
npx shadcn@latest init
```

When prompted, configure the paths to match your project structure (CSS file, component aliases, etc.). See the [shadcn documentation](https://ui.shadcn.com/docs/installation) for framework-specific setup.

Then declare the Vittal Design registry in `components.json` so the CLI can resolve `@vital-design/` dependencies:

```json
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
