# Presets, Tools & Agent Skills

> How Vittal Design separates presets, lint/doctor tooling, component skills, and product design-rule skills.

## Four-Layer Architecture

Vittal Design separates project bootstrapping, engineering checks, component-usage skills, and product design guidelines into four layers so each app installs only what it needs:

```text
Layer 1: Project Presets (vital-design repo — for new project init only)
  ├── vital-design-base : theme + utils + icons + fonts + lint + doctor + vital-design-skills
  └── vital-design-app  : vital-design-base + starter-react (reference shell & pages)

Layer 2: Engineering Tools (standalone registry items — shared by CI, developers, and agents)
  ├── @vital-design/vital-design-lint → vital-design.lint.{json,mjs} at project root
  └── @vital-design/vd-doctor         → scripts/vd-doctor.mjs

Layer 3: Component Usage Skills (this repo → .agents/skills/)
  ├── use-vital-design        (included in presets): how to install and compose VD v2 components
  ├── upgrade-vital-design    (included in presets): how to sync installed VD files to the latest registry
  └── migrate-to-vital-design (opt-in): move Bootstrap / legacy @fed/vital-design / custom UI onto VD v2

Layer 4: Product Design Rules Skill (vittal-design-rules repo → .agents/skills/, library-agnostic)
  └── vittal-design-rules     (installed via npx skills add):
        product UI/UX guidelines, pluggable rule check pack, product opt-out config, and Review Mode
```

## Why `vd-doctor` and `vital-design-lint` Live Outside `.agents/skills/`

`scripts/vd-doctor.mjs` and `vital-design.lint.{json,mjs}` are engineering tools executed by **CI, `npm run lint`, `npm run doctor`, and human developers**, not agent-only prompts:

- Keeping them at the project root / `scripts/` avoids coupling CI to `.agents/` (which many projects exclude in ESLint or Prettier).
- Shipping them as standalone registry items lets teams update lint rules and agent skills independently without overwriting each other.
- `use-vital-design` and `upgrade-vital-design` instruct agents **when and how to invoke** `npx oxlint` and `node scripts/vd-doctor.mjs`, rather than embedding those tools.

## What Each Project Type Installs

| Project Type                                      | Install                                                                                                                                                                  | Skip                                                 |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------- |
| **New Vital internal app**                        | `vital-design-app` preset + `vittal-design-rules` skill                                                                                                                  | `migrate-to-vital-design`                            |
| **Existing VD v2 app**                            | `@vital-design/vital-design-lint`, `vd-doctor`, `vital-design-skills` + `vittal-design-rules` skill (plus `vittal-design-rules.json` for intentional product exceptions) | Re-running presets                                   |
| **Legacy VD (`@fed/vital-design`) or non-VD app** | **Only `vittal-design-rules` skill** (run `node .agents/skills/vittal-design-rules/scripts/doctor-pack.mjs` directly, plus optional `vittal-design-rules.json`)          | Any `vital-design` registry items or `vd-doctor.mjs` |

> `vital-design-base` intentionally does not bundle `vittal-design-rules`: the component library is general-purpose, and each product decides which design guidelines it adopts and which rules belong in `vittal-design-rules.json` exceptions.

## Existing screens without React

For a visual review, [compare the screen with a design reference](https://git.gss.com.tw/FED/vital-design/-/blob/main/skills/migrate-to-vital-design/references/design-reference.md). This works even if the project only uses `vittal-design-rules`.

To adopt VD styles in plain HTML, Razor, or another non-React host, follow the [HTML migration guide](https://git.gss.com.tw/FED/vital-design/-/blob/main/skills/migrate-to-vital-design/references/plain-html.md). The [experimental CSS route](/docs/experimental/design-system) needs no bundler, registry, or `vd-doctor`. Do not load it alongside registry components: they share `data-slot` names.

## Unified Agent Skill Folder Layout

Every skill across both repositories follows the same three-part layout (`SKILL.md` entrypoint, `references/` documentation, `scripts/` executable checks):

```text
.agents/skills/
├── use-vital-design/
│   ├── SKILL.md
│   └── references/
│       └── composition-guide.md
├── upgrade-vital-design/
│   └── SKILL.md
├── migrate-to-vital-design/        # installed on demand
│   ├── SKILL.md
│   └── references/
│       ├── design-reference.md
│       ├── from-bootstrap.md
│       └── plain-html.md
└── vittal-design-rules/            # installed from vittal-design-rules
    ├── SKILL.md
    ├── references/                 # designer-maintained specs (core, content, tokens, components, patterns)
    └── scripts/                    # engineer-maintained check pack & lint plugin (doctor-pack.mjs, oxlint-plugin.mjs…)
```

VD v2 projects can run both layers in one command:

```bash
node scripts/vd-doctor.mjs --pack .agents/skills/vittal-design-rules/scripts/doctor-pack.mjs
```

> Projects running `eslint .` should add `.agents/` to their ESLint `ignores` so ESLint does not lint executable `scripts/*.mjs` inside installed skills.
