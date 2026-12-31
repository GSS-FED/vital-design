# vd-doctor

> Check that a project is set up the way the Vittal Design registry expects.

## Overview

`vd-doctor` checks the project around your components: settings, versions, and the files the registry installed. The [design lint](/docs/getting-started/design-lint) checks the classes in your code; `vd-doctor` finds what makes a correct component render wrong, such as a theme missing newer tokens or a `cn` that drops the type scale.

Once installed, `vd-doctor` runs on Node.js 18 or later without dependencies. Installation with the shadcn CLI requires a Node.js version supported by the CLI.

The `vital-design-base` and `vital-design-app` presets install it as `scripts/vd-doctor.mjs`. In an existing project:

```bash
npx shadcn@latest add @vital-design/vd-doctor
```

## Usage

Run it from the directory that holds `components.json`:

```bash
node scripts/vd-doctor.mjs
```

Each finding says what is wrong and how to fix it. The script exits with 1 when there is an error, so it can run in CI.

If Node.js falls outside the Vite preset range `^20.19.0 || >=22.12.0`, `vd-doctor` reports an error and exits with code 1 when the project directly depends on a version of Vite or `@vitejs/plugin-react` that requires this range. Otherwise, the version check only warns and does not fail CI.

| Option          | Effect                                                                                                    |
| --------------- | --------------------------------------------------------------------------------------------------------- |
| `--json`        | Print the findings as JSON, for scripts and coding agents                                                 |
| `--verbose`     | List each VD file that differs from the registry, and files in the VD folders that no registry item ships |
| `--offline`     | Skip the check that downloads the registry to compare files                                               |
| `--pack <file>` | Load an external check pack (for example `vittal-design-rules/scripts/doctor-pack.mjs`)                   |
| `--url <page>`  | Page URL passed to packs that run rendered browser checks                                                 |

## Checks

### Errors

| Check          | Finds                                                                                  |
| -------------- | -------------------------------------------------------------------------------------- |
| `node-version` | Node.js does not meet the Vite toolchain requirement                                   |
| `registry-url` | `components.json` without the `@vital-design` registry, or pointing at a mirror        |
| `theme-tokens` | A theme older than the components (`--app-canvas`, `--border-overlap`, the type scale) |
| `dependencies` | React below 19                                                                         |

### Warnings

| Check                | Finds                                                                                                                         |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `node-version`       | Node.js falls outside the Vite preset range, but the project may support it                                                   |
| `dependencies`       | `react-day-picker` other than 10, `@tanstack/react-table` other than 8, `@fed/vital-design`, CSS-in-JS, other UI libraries    |
| `fonts`              | Roboto or Noto Sans TC not loaded                                                                                             |
| `design-lint`        | No `.oxlintrc.json` extending `vital-design.lint.json`, or CI that does not run the lint                                      |
| `cn-text-sizes`      | A `cn` that does not know `text-h1` … `text-caption-2`                                                                        |
| `renamed-icons`      | Icon files with old names. If the scan finds no direct imports, check references manually before deleting the file.           |
| `template-button`    | The Vite template's `button.tsx` next to VD's `Button.tsx`                                                                    |
| `legacy-workarounds` | Workarounds newer components made unnecessary, such as a `DialogClose` inside `DialogHeader` or a Toast `z-index` in your CSS |
| `vd-files-drift`     | Installed VD files that differ from the registry: an older version, or edited in the project                                  |

### Info

| Check    | Finds                                              |
| -------- | -------------------------------------------------- |
| `skills` | No Vittal Design agent skills in `.agents/skills/` |

If the project does not use Vittal Design yet, `vd-doctor` still checks Node.js and points you to the `migrate-to-vital-design` skill.

`vd-files-drift` prints one line with the number of differing files; `--verbose` and `--json` list each file with its registry item, plus files in `ui/` and `icons/` that no item ships (removed from VD, or your own). It ignores formatting such as quote style, semicolons, line breaks, and trailing commas. It also ignores class order in literal class lists such as `className="flex p-2"` and `cn("flex p-2")`. Changes to operators, function calls, classes, prop order, or word order in ordinary strings count as differences.

The `upgrade-vital-design` skill starts from the `vd-files-drift` list. A file edited on purpose stays on that list; the skill keeps such edits and reapplies them after reinstalling.
