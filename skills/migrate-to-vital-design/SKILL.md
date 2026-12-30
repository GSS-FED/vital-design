---
name: migrate-to-vital-design
description: 'Migrates existing screens to Vittal Design (VD) in stages, from Bootstrap, another UI library, legacy @fed/vital-design, or custom UI. Use for React registry migrations or experimental CSS adoption in plain HTML, Razor, and other non-React apps. For new React screens use use-vital-design; for registry updates use upgrade-vital-design.'
allowed-tools: Read, Write, Edit, Bash
---

# Migrate to Vittal Design

An existing app has its own conventions, tests, and code other people depend on. Do not redo whole pages in one go: change it in layers, one small commit at a time, and check each step. Component installs and APIs are in [use-vital-design](../use-vital-design/SKILL.md); what the screens should look like comes from the vittal-design-rules skill (layouts, button hierarchy, copy). When the rules skill finds a screen that does not follow the rules, this skill is how you change it.

## 0. Prepare

1. **Identify the host**: find the page templates and stylesheet entry point. For React, run commands from the frontend package. For plain HTML, Razor, or other non-React hosts, follow [the experimental CSS route](./references/plain-html.md). It needs no bundler or registry. For design review alone, use [design comparison](./references/design-reference.md) without changing the app.
2. **Read the app's own rules**: `AGENTS.md`, `CLAUDE.md`, `.cursor/rules`, `CONTRIBUTING.md`. Note the styling approach (CSS Modules, Tailwind, CSS-in-JS), whether copy goes through i18n, the icon library, the checks CI runs, and the commit format.
3. **Ask what is off limits for now**: for example a shell another team owns or a runtime the host embeds. These stay untouched in this migration; note them in the app's `AGENTS.md` with the reason.
4. **Start clean on a branch** (`git status` clean, for example `chore/vd-migrate-<area>`). Do not work on the default branch and do not push unless the owner says so.
5. **Record a baseline**: run the app's checks and note failures that already exist. Take screenshots of the screens in scope at 390, 768, and 1440 wide. When there is a design screenshot or working example, also follow [references/design-reference.md](./references/design-reference.md) and record the differences.

## 1. Set up VD (L3: confirm first)

For non-React hosts, use the CSS setup in [plain-html.md](./references/plain-html.md), then continue at step 2. Never load the contract stylesheet alongside registry components: they share slot names.

### React registry only

Skip this setup when `components.json` already has the `@vital-design` registry.

Follow Host in [use-vital-design](../use-vital-design/SKILL.md), then install the base so the theme, `cn`, icons, fonts, design lint, and skills match a new project:

```bash
npx shadcn@latest add https://vittal.design/r/vital-design-base.json
```

Then run `node scripts/vd-doctor.mjs` (the base installs it) and fix its errors before the first screen: it checks the registry URL, theme tokens, fonts, lint setup, and dependency versions, and flags the legacy `@fed/vital-design` package and other UI libraries still installed.

Files the app already has, such as its own `.oxlintrc.json`, are left alone; add `"jsPlugins": ["@shadcn/lint"]` and `"extends": ["./vital-design.lint.json"]` to it yourself. Do not change any screen in this step. Commit it on its own. Remove the old framework's stylesheet only when every screen that needs it has moved; until then both load.

From Bootstrap, also read [references/from-bootstrap.md](./references/from-bootstrap.md) for forms and tests.

## 2. Change in layers

Always in this order. Do not start a layer until the one before it passes the checks.

| Layer               | What changes                                                 | Examples                                                                                                | Who decides                        |
| ------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| **L1 style values** | Values only; same structure, same components                 | hex → color token, `14px` → `text-body`, weight 600 → 500, shadows and radii → tokens                   | You                                |
| **L2 components**   | Migrate one kind of control at a time                        | React: replace `<button>` with `Button`. Plain HTML: keep the button and apply the contract attributes. | You; explain in the merge request  |
| **L3 layout**       | Page structure, the shell, button placement, package changes | Filters into their own card, the app shell, two primaries in one row, dropping styled-components        | **The owner or a designer, first** |

### L1

- Keep the app's styling approach. In CSS Modules write `var(--grayscale-800)`, `var(--text-body)` and `var(--text-body--line-height)`, `var(--shadow-base)`, `var(--radius-md)`; do not rewrite CSS Modules as Tailwind. In Tailwind use the token classes.
- Use only tokens the theme defines. Tailwind 4 emits only the theme variables something uses: before relying on a `var(--…)` in CSS Modules, check it exists in the browser, or declare it with `@theme static`.
- A color whose nearest token looks clearly different, or two colors (hover and selected) that would become the same token: list them for a designer instead of picking one.
- Format only the files you changed.

### L2

- One kind of component per step and per commit.
- Keep behavior: events, disabled states, ARIA, keyboard, and test selectors (`data-testid`, roles). Update tests whose contract moved; see the table in [references/from-bootstrap.md](./references/from-bootstrap.md).
- For plain HTML, follow the markup and behavior checks in [plain-html.md](./references/plain-html.md). The remaining L2 instructions apply only to registry components.
- Check "Compiles but renders wrong" in use-vital-design for every component you add.
- Do not edit files in `src/components/ui/`, `src/components/icons/`, or `src/blocks/`. To change a VD block's content, copy it into the app's own folder; to adjust a component's style, scope it from outside with `data-slot`.

### L3

- Do not change code yet. For each item list the current screenshot, the rule it breaks, the proposed change, and the files and risk. Wait for confirmation.
- Then one page and one item at a time.
- The legacy `@fed/vital-design` package and CSS-in-JS can stay in old code until their L3 step; new code must not use them.

## 3. Every step

1. Run the app's checks. For the React registry route, also run `npx oxlint` and `node scripts/vd-doctor.mjs`. For the CSS route, check the host and embedded UI as described in [plain-html.md](./references/plain-html.md). Nothing that passed at baseline may fail.
2. Screenshot the same screens at 390, 768, and 1440 and compare with the baseline. A visual change the step did not intend means fix or `git revert` that step. With a design reference, compare against it too, as in [references/design-reference.md](./references/design-reference.md).
3. One commit per step, naming the layer and what changed, for example `style(orders): L1 colors to tokens`.

## 4. Hand off

In the merge request list each step with its commit, the checks, before and after screenshots, the differences still open against the design reference, what you left for a designer to decide, what you did not touch (off-limits areas, out of scope, tests that already failed), and the suggested next step.
