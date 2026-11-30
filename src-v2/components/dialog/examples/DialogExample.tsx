'use client';

import { Button } from '@/components/button/Button';
import {
  Dialog,
  DialogBackdrop,
  DialogBody,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  DialogViewport,
} from '@/components/dialog/Dialog';
import {
  Field,
  FieldGroup,
  FieldLabel,
} from '@/components/field/Field';
import { Input } from '@/components/input/input/Input';
import { useRef } from 'react';

export function DialogExample() {
  // The close button comes first in the header, so point initial focus at
  // the first field.
  const nameRef = useRef<HTMLInputElement>(null);

  return (
    <Dialog>
      <DialogTrigger render={<Button>Add member</Button>} />
      <DialogPortal>
        <DialogBackdrop />
        <DialogViewport>
          <DialogPopup initialFocus={nameRef}>
            <DialogHeader>
              <div className="space-y-1">
                <DialogTitle>Add member</DialogTitle>
                <DialogDescription>
                  We will email an invitation to join this workspace.
                </DialogDescription>
              </div>
              <DialogClose />
            </DialogHeader>
            <DialogBody>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="dialog-member-name" required>
                    Name
                  </FieldLabel>
                  <Input
                    ref={nameRef}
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
          </DialogPopup>
        </DialogViewport>
      </DialogPortal>
    </Dialog>
  );
}
