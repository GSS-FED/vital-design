# Migrating from Bootstrap

Reference for [migrate-to-vital-design](./SKILL.md) when the app is currently styled with Bootstrap. Component APIs are in [use-vital-design](../use-vital-design/SKILL.md).

## Forms

Formik `<Field type="checkbox">` binds to a native input. Vittal Design controls do not. Wire each one from its own callback:

- `Input` forwards the DOM change event and accepts `name`, so `value={values.email}` with `onChange={handleChange}` works.
- `PasswordInput` and `SearchBar` call `onChange` with a `string`. `handleChange` then reads `event.target` on that string and the field stays empty. Write the value back yourself. Other `<input>` props are forwarded, so `id`, `name`, `autoComplete`, and `onBlur={handleBlur}` work as usual:

  ```tsx
  <PasswordInput
    id="password"
    name="password"
    autoComplete="current-password"
    value={values.password}
    onChange={(value) => setFieldValue('password', value)}
    onBlur={handleBlur}
  />
  ```

- `Checkbox` uses `checked` (`boolean`) and `onCheckedChange`. Mixed state is `indeterminate`, not `checked="'indeterminate'"`. See the Checkbox example in [use-vital-design](../use-vital-design/SKILL.md).

## Test contracts

Tests written against Bootstrap markup move to Vittal Design's ARIA contracts:

| Old contract (Bootstrap)                                               | New contract (Vittal Design)                                                        |
| ---------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `input.checked` (HTMLInputElement)                                     | `checkbox.getAttribute('aria-checked')`                                     |
| CSS class `text-decoration-line-through`                               | CSS class `line-through` (Tailwind)                                         |
| `role="menu"` + Bootstrap `show` class                                 | your own `aria-expanded` / conditional render                               |
| `getByRole('button', …)` for dropdown items                            | `getByRole('menuitem', …)`                                                  |
| `fireEvent.change(select, { target: { value } })` on native `<select>` | click `getByRole('combobox', …)`, then `getByRole('option', { name })`      |
| Toast with `role="status"`                                             | Vittal Design `Toast` renders `role="dialog"`, like `Dialog`; query dialogs by name |

**Done when**: every Bootstrap class, `bootstrap-icons` glyph, and Bootstrap JS behaviour in the app has a Vittal Design or Tailwind replacement, and no test asserts on Bootstrap markup.
