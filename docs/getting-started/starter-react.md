# React Starter

> A product starting point that follows the vittal-design-rules layouts, with shell, list, detail, form, settings, and error pages.

## Start a new project

```bash
npx shadcn@latest init --template vite --name my-app \
  --preset https://vittal.design/r/vital-design-app.json
cd my-app/src/components/ui
if ls | grep -qx Button.tsx; then rm button.tsx
else mv button.tsx button.tmp.tsx && mv button.tmp.tsx Button.tsx; fi
cd -
```

The `vital-design-app` preset is `vital-design-base`, which sets up the theme, fonts, and design lint (see [Installation](/docs/getting-started/installation)), plus `@vital-design/starter-react`, which adds the sample app and replaces the template's `src/App.tsx` and `src/main.tsx`. The Vite template always adds its own `button.tsx`, which differs from Vittal Design's `Button.tsx` only in case, and `tsc` rejects that. On Linux they are two files, so the lines after `init` delete the template's. On macOS and Windows the file system ignores case, so they are one file: it already has Vittal Design's content but keeps the name `button.tsx`, and the lines rename it in two steps. Do not just `rm button.tsx` there; that deletes Vittal Design's Button.

Then run `cd my-app && npm run dev` and open `#/repairs`.

## What you get

The sample data is a repair-request app; replace the pages and data with your own. These files are your project's code, so change them freely. `src/components/ui/`, `src/components/icons/`, and `src/blocks/` are Vittal Design source: reinstall them to update.

| Path                                                                             | What it is                                                                                     |
| -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `src/components/layout/AppShell.tsx`                                             | Shell: cloud sidebar, gray content area, mobile top bar                                        |
| `src/components/layout/AppSidebar.tsx`                                           | Sidebar, adapted from `sidebar-cloud-02`; menu, logo, and account are in the `data` at the top |
| `src/components/layout/MobileTopBar.tsx`, `src/components/layout/mobileShell.ts` | Mobile top bar (< 768)                                                                         |
| `src/components/PageHeader.tsx`                                                  | Page header: title, view tabs, actions, and the "‹ List name" back title on detail pages       |
| `src/components/StatusTag.tsx`                                                   | Status tag whose color comes from the data                                                     |
| `src/components/EmptyState.tsx`                                                  | Empty state                                                                                    |
| `src/components/FilterSelect.tsx`                                                | Filter-bar select ("label ▾")                                                                  |
| `src/components/MoreMenu.tsx`                                                    | "⋯ More" button and menu                                                                       |
| `src/components/ConfirmAlert.tsx`                                                | Confirmation (`AlertDialog`)                                                                   |
| `src/components/UnsavedDialog.tsx`, `src/lib/useUnsavedGuard.ts`                 | Confirm before leaving with unsaved changes                                                    |
| `src/components/Stepper.tsx`                                                     | Stepper                                                                                        |
| `src/components/DisabledTooltip.tsx`                                             | Disabled button with a tooltip that explains why                                               |
| `src/components/data-grid/`                                                      | List table `ListDataTable` and floating selection bar `BulkSelectionBar`                       |
| `src/pages/`                                                                     | Sample pages: list, detail, create, settings (master-detail), error                            |
| `src/lib/router.ts`                                                              | Small hash router; swap in react-router if you need it                                         |
| `src/data/repairs.ts`                                                            | Sample data                                                                                    |

The product components in `src/components/` are ones Vittal Design does not have yet. They will become registry components one by one; switch to those when they ship.

## Layout rules

How screens are laid out, where buttons go, and how copy is written follow [vittal-design-rules](https://git.gss.com.tw/FED/vittal-design-rules). The sample pages follow its `patterns/`. The repository is on the internal GitLab; outside it, the sample pages are the reference.
