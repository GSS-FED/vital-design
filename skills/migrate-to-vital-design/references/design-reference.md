# Comparing with a design reference

Use this when the screens being changed have a design screenshot or a working example. A before-and-after comparison only shows that nothing changed by accident; it does not show that the result matches the design.

This page works on its own: the app does not need Vittal Design installed, so it also applies to plain HTML front ends that only follow the vittal-design-rules skill.

1. **Name the reference.** Record the target screen and where the reference comes from, and check that the files open. Relative image paths in a Markdown file need the images or a working page shipped with it. With only the written rules, finish the vittal-design-rules audit and report which design reference is missing.
2. **Match the conditions.** Compare side by side at the same viewport width and height, zoom, data, theme, and interaction state. For an embedded page, also record the host shell's mode and whether it is expanded. Compare the default screen and each requested state (editing, empty, error) separately.
3. **Check what differs.** Position of the header and action bar, selected styles, spacing between content, card arrangement, and table headers. Keep the reference location, the implementation screenshot, and your notes. Report scan, overflow, and interaction test results separately: passing them does not show that the screen matches.
4. **Record what you could not align.** For each difference, give the steps to reproduce, the cause, and the fix. State the scope of any intentional product difference in the shell or data. If a reference image arrives later, compare again under the same conditions.
