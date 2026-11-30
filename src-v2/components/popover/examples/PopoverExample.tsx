'use client';

import { Button } from '@/components/button/Button';
import {
  Popover,
  PopoverArrow,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/popover/Popover';

export function PopoverExample() {
  return (
    <Popover>
      <PopoverTrigger
        render={<Button theme="default">View sync status</Button>}
      />
      <PopoverContent
        sideOffset={8}
        collisionPadding={16}
        className="flex max-w-[400px] flex-col gap-2"
      >
        <PopoverArrow />
        <PopoverTitle>Last synced 5 minutes ago</PopoverTitle>
        <PopoverDescription>
          Changes from the shared drive sync every 15 minutes. Files
          edited since then will show up in the next sync.
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}
