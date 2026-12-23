'use client';

import { useI18n } from 'fumadocs-ui/contexts/i18n';
import {
  PageTOCPopover,
  PageTOCPopoverContent,
  PageTOCPopoverItems,
  PageTOCPopoverTrigger,
} from 'fumadocs-ui/layouts/docs/page';
import { useEffect, useRef } from 'react';

export function MobileTableOfContents() {
  const { text } = useI18n();
  const trigger = useRef<HTMLButtonElement>(null);

  // The decorative circle would prefix the button name with a decimal fraction.
  useEffect(() => {
    trigger.current
      ?.querySelector('[role="progressbar"]')
      ?.setAttribute('aria-hidden', 'true');
  }, []);

  return (
    <PageTOCPopover
      onKeyDown={(event) => {
        if (
          event.key === 'Escape' &&
          trigger.current?.getAttribute('aria-expanded') === 'true'
        ) {
          trigger.current.click();
          trigger.current.focus();
        }
      }}
    >
      <PageTOCPopoverTrigger
        ref={trigger}
        aria-description={text.toc}
      />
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
