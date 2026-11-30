'use client';

import { Button } from '@/components/button/Button';
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/sheet/Sheet';

const details = [
  { label: 'Customer', value: 'Jamie Chen' },
  { label: 'Status', value: 'Awaiting shipment' },
  { label: 'Placed on', value: 'Nov 28, 2026' },
  { label: 'Total', value: '$248.00' },
];

export function SheetExample() {
  return (
    <Sheet modal={false} disablePointerDismissal>
      <SheetTrigger
        render={<Button theme="default">View order details</Button>}
      />
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Order #1024</SheetTitle>
          <SheetDescription>
            The page stays interactive while this panel is open.
          </SheetDescription>
        </SheetHeader>
        <SheetBody>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3">
            {details.map(({ label, value }) => (
              <div key={label} className="contents">
                <dt className="text-grayscale-opacity-600">
                  {label}
                </dt>
                <dd className="text-grayscale-opacity-800">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </SheetBody>
      </SheetContent>
    </Sheet>
  );
}
