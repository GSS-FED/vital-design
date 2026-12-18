'use client';

import {
  PageTOCPopover,
  PageTOCPopoverContent,
  PageTOCPopoverItems,
  PageTOCPopoverTrigger,
} from 'fumadocs-ui/layouts/docs/page';
import { useRef } from 'react';

export function MobileTableOfContents() {
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <PageTOCPopover>
      <PageTOCPopoverTrigger ref={trigger} />
      <PageTOCPopoverContent
        onClick={(event) => {
          if (
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey ||
            !(event.target instanceof Element) ||
            !event.target.closest('a[href^="#"]')
          )
            return;

          // Fumadocs owns the open state. Dismiss via its trigger so the
          // selected section is visible even when the hash hasn't changed.
          trigger.current?.click();
        }}
      >
        <PageTOCPopoverItems />
      </PageTOCPopoverContent>
    </PageTOCPopover>
  );
}
