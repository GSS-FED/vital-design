'use client';

import { Button } from '@/components/button/Button';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/dialog/Dialog';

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
