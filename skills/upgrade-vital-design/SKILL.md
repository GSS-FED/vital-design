---
name: upgrade-vital-design
description: "Brings an app that already installed Vital Design (Vittal Design) v2 from the @vital-design registry up to the current registry: reinstalls components, icons, theme, and utils, keeps the app's own edits, replaces renamed or removed items, and checks the result against the previous version. Use when asked to update, upgrade, or sync Vital Design / VD in a consumer app, or when an app's copied VD files lag behind vittal.design. Do not use for a first install (use use-vital-design) or inside the @fed/vital-design source repository."
allowed-tools: Read, Write, Edit, Bash
---

# Upgrade Vital Design

A consumer app owns copies of the registry files, so it does not get Vital Design fixes until someone reinstalls them. This skill reinstalls everything the app already uses in one pass, then repairs what the reinstall breaks. Install and composition rules are in [use-vital-design](../use-vital-design/SKILL.md); this skill only covers bringing an existing install forward.

The upgrade rewrites dozens of files. Do it on its own branch, separate from feature work, and agree with the app's owner before you start.

## 1. Prepare

1. **Find the VD root.** It is the directory holding `components.json` (often `web/` in a monorepo). Run every command below from there.
2. **Run vd-doctor.** `node scripts/vd-doctor.mjs` (install it first with `npx shadcn@latest add @vital-design/vd-doctor` if the script is missing). It reports the registry URL, missing theme tokens, an old `cn`, renamed icons, workarounds newer VD makes unnecessary, and every installed file that differs from the registry; keep the output for steps 2 to 5.
3. **Check the registry URL.** `components.json` must have `"@vital-design": "https://vittal.design/r/{name}.json"`. A mirror (any other host) can be months behind; switch it to the official URL first, or the reinstall installs the old version again.
4. **Start clean.** `git status` must be clean. Create a branch from the latest default branch (for example `chore/vd-upgrade`).
5. **Record a baseline.** Install dependencies with the lockfile's package manager, then run the app's own checks (type check, lint, tests, production build; read the CI file for the exact list). Note the lint warning count. Every check that passes now must still pass at the end. A check that already fails stays on the list: fix it if the upgrade is the cause (for example a format check failing on `scripts/vd-doctor.mjs`, see step 3), otherwise tell the owner.
6. **Read what changed.** Read the changelog from the month the app installed VD onward: https://vittal.design/docs/changelog.md (繁中：https://vittal.design/zh-tw/docs/changelog.md). Breaking entries list renamed items and changed APIs.

## 2. Find the app's own edits

Reinstalling overwrites every VD file, so find what the app changed in them first. `node scripts/vd-doctor.mjs --verbose` lists the files that differ from the registry (`vd-files-drift`); the git history below says which of those the app edited and why.

```bash
# The commit that first added the VD files, then every later change to them
git log --reverse --format='%h %ad %s' --date=short -- src/components/ui src/components/icons src/blocks src/lib/utils.ts | head -1
git diff <install-commit> HEAD --stat -- src/components/ui src/components/icons src/blocks src/lib/utils.ts
```

Read each changed file's diff and sort it:

- **New files in `ui/` or `icons/`** that the registry also has (installed later): reinstall them like the rest.
- **The app's own files** (an icon VD does not publish, a helper like `icons/extra.tsx`): keep them; skip them in step 3.
- **Edits to VD files**: save them as a patch to reapply in step 4, and read the commit message for why.

  ```bash
  git diff <install-commit> HEAD -- src/components/ui/Input.tsx src/components/ui/Tabs.tsx > /tmp/vd-local.patch
  ```

  Before keeping an edit, check whether the registry already does the same thing (`curl -s https://vittal.design/r/<name>.json | jq -r '.files[0].content'`). Example: a `Toast` raised to `z-[10050]` to cover dialogs is no longer needed once the registry `Toast` is `z-10000`.

- **Workarounds in the app's own CSS and wrappers** (`[data-slot=…]` rules in global CSS, props passed in every call): treat them the same way. vd-doctor's `legacy-workarounds` names the known ones; for others, compare with the registry file and drop what it now does itself.

**Done when**: every changed VD file is marked reinstall, keep as app code, or reapply.

## 3. Reinstall

vd-doctor names the registry item of every file that differs. Files that ship inside another item (`ComboboxTagsValue.tsx` is part of `combobox`) get that item's name:

```bash
node scripts/vd-doctor.mjs --json | jq -r '.[] | select(.id=="react/vd-files-drift" and .item) | .item' | sort -u
```

`--verbose` also lists files in `ui/` and `icons/` that no registry item ships: an item VD removed (step 5), or the app's own file (keep it). Renamed icons are listed by `renamed-icons` instead.

Reinstall those items with the theme and utils in one command (runner from the lockfile, as in use-vital-design). Files that already match the registry need no reinstall:

```bash
npx shadcn@latest add @vital-design/vital-theme @vital-design/utils @vital-design/<item> … --yes --overwrite
```

Also add the new names of renamed icons the app uses (for example `@vital-design/icon-xmark`). Leave out deprecated aliases (`icon-info`, `icon-caret-down`, `icon-caret-up`); add their replacements from the step 5 table instead (`icon-circle-info`, `icon-caret-down-solid`, `icon-caret-up-solid`) when the app imports them. Skip renamed icons nothing imports; delete the old file. Then review what the reinstall touched outside `ui/` and `icons/`:

- **`package.json`**: version ranges the registry now requires (for example `react-day-picker` `^9` → `^10`). Install so the lockfile follows.
- **Global CSS**: the theme adds tokens (`--border-overlap`, `--app-canvas`, the `text-h1`…`text-caption-2` type scale, `.dark` overrides). Delete the `/* ---break--- */` comment shadcn may leave, and any local CSS that now duplicates a theme token.
- **`lib/utils.ts`**: keep the registry version (`createCn`, which knows the type scale) and add back only exports the app itself added.
- **Formatting**: if the app runs Prettier, format now so the diff shows real changes only. Add `scripts/vd-doctor.mjs` to `.prettierignore`: reinstalling overwrites it, and a format check would fail on it.

**Done when**: the type check runs (it may still fail on renamed imports).

## 4. Reapply the app's edits

```bash
git apply --reject --whitespace=nowarn /tmp/vd-local.patch
```

For each rejected hunk, read the new registry file: either VD now covers the edit (drop it) or it moved (apply it by hand). Mention every reapplied edit in the commit message so the next upgrade finds it. Each one is also a candidate VD issue.

## 5. Replace renamed and removed items

**Icons.** Rename imports and JSX at every call site, then delete the old icon files. These renames are from the 2026-11 changelog entries; check the changelog for newer ones.

| Old                                          | New                                       |
| -------------------------------------------- | ----------------------------------------- |
| `CloseIcon`                                  | `XmarkIcon`                               |
| `ChevronDownIcon` / `Up` / `Left` / `Right`  | `AngleDownIcon` / `Up` / `Left` / `Right` |
| `ChevronDoubleLeftIcon` / `Right`            | `AnglesLeftIcon` / `AnglesRightIcon`      |
| `CalendarIcon`                               | `CalendarDaysIcon`                        |
| `SearchIcon`                                 | `MagnifyingGlassIcon`                     |
| `DisabledIcon`                               | `BanIcon`                                 |
| `InfoIcon` (deprecated alias)                | `CircleInfoIcon`                          |
| `CaretDownIcon` / `CaretUpIcon` (deprecated) | `CaretDownSolidIcon` / `CaretUpSolidIcon` |

Delete a deprecated alias file once nothing imports it.

**Blocks.** When a block left the registry (for example `data-table-group-01` after the data table was reorganized), find what the app imports from it. If the app only borrows helpers, move those files next to the code that uses them as app code and delete the rest. Moving to the replacement block (`data-table`) usually means rewriting the table, so ask the owner before doing it in the same branch.

**Done when**: the type check, lint, and build pass, and `rg` finds no imports of removed items.

## 6. Repair sizes and dialogs

These follow from VD design changes and the type check does not catch them. Fix them the way VD's own components do; do not scale icons with `!` overrides or negative margins.

- **Icon frames.** VD icons are 20×20 frames with padding around the glyph; old icons filled their box. Old sizes therefore render smaller. Size icons to VD's frame sizes:
  - inside `Button`: no size class, mark `data-icon="inline-start"` / `"inline-end"` and let `Button` size it;
  - standalone chevrons and toolbar icons: `size-5`;
  - a ✕ that closes a panel or dialog: `size-[22px]`, like `Dialog` and `Sheet`;
  - table group rows: `CaretDownSolidIcon` at `size-5` rotated `-90` when collapsed; sort indicators: stacked `CaretUpSolidIcon` / `CaretDownSolidIcon` at `size-3.75`, as in the `data-table` block.
- **Wrappers that size every child** (`[&>svg]:size-3.5` on an app's icon button) shrink VD icons. Remove the blanket rule and size each child, so the app's own icons keep their size.
- **Dialogs.** `DialogPopup` now renders its own ✕:
  - pass `closeLabel` in the app's language (`closeLabel={t('common:actions.close')}`); the default is `"Close"`;
  - remove a `<DialogClose />` the app placed in `DialogHeader`, or there will be two;
  - a wrapper that hid the built-in ✕ (`showCloseButton={false}`) and drew its own only to translate the label: remove both and pass `closeLabel`;
  - pass `showCloseButton={false}` on confirmations that already have explicit buttons;
  - `DialogHeader` is now white with the description under the title; tell the owner every dialog changes look.
- **Ellipsis and other glyphs** may change tone (for example `EllipsisIcon` dropped its built-in 0.55 opacity). Accept VD's look unless the owner says otherwise.

## 7. Verify

1. Rerun every baseline check. Lint warnings should not go up. Rerun `node scripts/vd-doctor.mjs --verbose`: no errors, and `vd-files-drift` lists only the files you kept as app edits. Run it again right before committing: the registry can publish during a long upgrade, and files you already reinstalled then differ again. Reinstall those items.
2. Compare the UI with the previous version side by side. Check out the default branch in a second worktree and run both dev servers:

   ```bash
   git worktree add ../app-main main && (cd ../app-main && npm ci)
   ```

   If the backend cannot run (private packages, no database), point both dev servers at a small stub server that returns fixture JSON for the screens you check.

3. Screenshot the same screens in both: a list or table with grouping and sorting, each kind of dialog, side panels, the dashboard, and every screen whose code you touched in steps 4–6. Crop to the changed parts and stack before over after. Fix anything that differs and was not an intended VD change.
4. Headless Chromium reports `hover: none`, and Tailwind v4 only applies `hover:` on hover-capable devices, so hover states do not render there. Check them through keyboard focus (`group-focus-visible`) or a headed browser.

**Done when**: every check passes and every visible difference is either fixed or listed for the reviewer.

## 8. Hand off

Split the work into commits a reviewer can judge one at a time:

1. `chore`: reinstall, reapplied edits, renamed icons, removed blocks;
2. `fix`: sizes and dialogs from step 6 that keep the previous look;
3. `style`: changes that adopt VD's new look on purpose (for example a table that now looks like the `data-table` block). Keep each in its own commit so the reviewer can revert it.

In the merge request description, list each commit, the checks you ran, the before/after screenshots, what you could not check (backend flows, mobile, screens behind external services), and every app edit you reapplied. Do not commit local tool folders such as `.amp/`.
