'use client';

import { Button } from '@/components/button/Button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/tooltip/Tooltip';
import { GearIcon } from '@/icons/GearIcon';

export function TooltipExample() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              variant="text"
              theme="default"
              size="icon-md"
              aria-label="Settings"
            >
              <GearIcon data-icon="inline-start" />
            </Button>
          }
        />
        <TooltipContent collisionPadding={16}>
          Settings
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
