# Plain HTML and other non-React hosts

Use this experimental `@fed/vital-ui` CSS route for existing HTML, Razor templates, or another runtime that can emit the contract attributes. It requires no React, bundler, shadcn registry, or `vd-doctor`. For a visual review alone, [compare with the design reference](./design-reference.md) without loading any CSS.

## Check the host before loading CSS

Identify the app-owned container, shared shell, and embedded plugins. Check for existing `data-slot` names and custom properties that might collide. Do not load the contract stylesheet alongside VD registry components: they use the same slots. Capture the host and plugin states before changing styles.

Confirm the setup with the owner. Follow [Load the CSS](https://vittal.design/docs/experimental/design-system/#load-the-css) for the file order and URLs. `@fed/vital-ui` is not published on npm.

- If the host allows external stylesheets, use hosted v0 with all components or just the ones in scope.
- For a restrictive content security policy, a single-file build, or an exact version pin, bundle the required CSS from a known VD commit. Record that commit and the source files. Keep the copies unchanged and scope overrides to the app container in the app's own CSS.

## Migrate and verify one control at a time

1. **L1:** Check that the token resolves on the target element in the browser before replacing a literal with `var(...)`. Keep the existing theme for areas outside the migration.
2. **L2:** Keep the native element and its handlers. Apply the slots, variants, and state attributes from [support.yaml](https://vittal.design/vital-ui/v0/support.yaml) for the version in use. For example, a primary button uses `<button type="button" data-slot="button" data-theme="primary">Save</button>`. CSS does not supply keyboard behavior, focus management, or ARIA. Check these and the disabled state in the rendered page.
3. **After each step:** Run the project's checks and compare the same host and plugin states, including menus, notifications, and toasts rendered outside the container. If shared styles leak, undo the offending change, keep the local theme, and report the affected surface. Record any states you could not test. Get approval before changing layout (L3).
