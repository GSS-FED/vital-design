# Dialog

> A modal surface for focused confirmations, decisions, and short forms.

## Preview

```tsx
import { Button } from '@/components/ui/Button';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/Dialog';
import {
  Field,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/Field';
import { Input } from '@/components/ui/Input';

export function DialogExample() {
  return (
    <Dialog>
      <DialogTrigger render={<Button>Add member</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add member</DialogTitle>
          <DialogDescription>
            We will email an invitation to join this workspace.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="dialog-member-name" required>
                Name
              </FieldLabel>
              <Input
                id="dialog-member-name"
                placeholder="Wendy Lee"
                required
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="dialog-member-email" required>
                Email
              </FieldLabel>
              <Input
                id="dialog-member-email"
                type="email"
                placeholder="name@example.com"
                required
              />
            </Field>
          </FieldGroup>
        </DialogBody>
        <DialogFooter>
          <DialogClose
            render={<Button theme="default">Cancel</Button>}
          />
          <DialogClose
            render={<Button theme="primary">Add</Button>}
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

## Usage

`Dialog` is built on Base UI Dialog. Put `DialogContent` in the root next to the trigger: it renders the portal, backdrop, viewport, and popup. Compose the header, title, description, body, and footer inside it so the title and description remain accessible to assistive technology.

`DialogContent` renders the ✕ in the header's top-right corner. That ✕ is the last node in the popup, so opening the dialog focuses the first form field, or the first footer button when there is none. Do not put a `DialogClose` icon in `DialogHeader`; pass `showCloseButton={false}` to hide the ✕. In the footer, the cancel button is a Default button (`theme="default"`) left of the primary action.

## Sizes

```tsx
import { Button } from '@/components/ui/Button';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/Dialog';

const sizes = ['small', 'medium', 'large', 'max'] as const;

export function DialogSizesExample() {
  return (
    <div className="flex flex-wrap gap-3">
      {sizes.map((size) => (
        <Dialog key={size}>
          <DialogTrigger
            render={<Button className="capitalize">{size}</Button>}
          />
          <DialogContent size={size}>
            <DialogHeader>
              <DialogTitle className="capitalize">
                {size} dialog
              </DialogTitle>
            </DialogHeader>
            <DialogBody>
              Dialog popup width is controlled by the size prop.
            </DialogBody>
            <DialogFooter>
              <DialogClose
                render={<Button theme="default">Close</Button>}
              />
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
```

| Size     | Max width | Use                                                             |
| -------- | --------- | --------------------------------------------------------------- |
| `small`  | 360px     | A message or one or two fields                                  |
| `medium` | 600px     | A common form, settings with descriptions, a single list choice |
| `large`  | 800px     | Longer forms, or a form with a small table                      |
| `max`    | 1200px    | Multi-step flows or two columns                                 |

The dialog keeps 40px from the left, right, and top of the window and 60px from the bottom; when the window is smaller it fills that space and only `DialogBody` scrolls.

## Anatomy

```tsx
<Dialog>
  <DialogTrigger />
  <DialogContent>
    <DialogHeader>
      <DialogTitle />
      <DialogDescription />
    </DialogHeader>
    <DialogBody />
    <DialogFooter />
  </DialogContent>
</Dialog>
```

`DialogContent` is short for the separate parts below. Use them when one of them needs its own props, such as `container` on `DialogPortal`:

```tsx
<DialogPortal>
  <DialogBackdrop />
  <DialogViewport>
    <DialogPopup>{/* header, body, footer */}</DialogPopup>
  </DialogViewport>
</DialogPortal>
```

## Props

`Dialog` accepts Base UI `Dialog.Root` props, including `open`, `defaultOpen`, `onOpenChange`, `modal`, and `disablePointerDismissal`.

### DialogContent

`DialogPopup` takes the same props.

| Prop              | Type                                      | Default    | Description                                    |
| ----------------- | ----------------------------------------- | ---------- | ---------------------------------------------- |
| `size`            | `'small' \| 'medium' \| 'large' \| 'max'` | `'medium'` | Controls the maximum width                     |
| `showCloseButton` | `boolean`                                 | `true`     | Renders the ✕ in the header's top-right corner |
| `closeLabel`      | `string`                                  | `'Close'`  | `aria-label` of the ✕, such as `關閉`            |
| `className`       | `string`                                  | -          | Additional CSS classes                         |
| `children`        | `ReactNode`                               | -          | Dialog content and sub-parts                   |

The popup has `data-slot="dialog-content"` (`dialog-popup` when you compose `DialogPopup`) and `data-size` set to the size, including the default `medium`.

### DialogClose

| Prop         | Type        | Default   | Description                                  |
| ------------ | ----------- | --------- | -------------------------------------------- |
| `children`   | `ReactNode` | -         | Optional custom close button content         |
| `render`     | `ReactNode` | -         | Renders a custom element as the close button |
| `aria-label` | `string`    | `'Close'` | Accessible label for the default icon button |

## Accessibility

Always include `DialogTitle` in the popup. Add `DialogDescription` when the dialog needs extra context, and keep destructive or irreversible actions explicit in the footer.
