'use client';

import { Calendar } from '@/components/calendar/Calendar';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/input/input-group/InputGroup';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/popover/Popover';
import { CalendarDaysIcon } from '@/icons/CalendarDaysIcon';
import { CircleXmarkIcon } from '@/icons/CircleXmarkIcon';
import { format } from 'date-fns';
import { useRef, useState } from 'react';

export function CalendarInsideDatePickerExample() {
  const [date, setDate] = useState<Date | undefined>();
  const [open, setOpen] = useState(false);
  const fieldRef = useRef<HTMLDivElement>(null);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <InputGroup ref={fieldRef} className="w-70">
        <PopoverTrigger
          nativeButton={false}
          render={
            <InputGroupInput
              data-slot="input-group-control"
              readOnly
              aria-label="Date"
              value={date ? format(date, 'yyyy/MM/dd') : ''}
              placeholder="Select a date"
              className="cursor-pointer"
            />
          }
        />
        <InputGroupAddon align="inline-end">
          {date ? (
            <InputGroupButton
              size="icon-xs"
              aria-label="Clear date"
              onClick={() => setDate(undefined)}
            >
              <CircleXmarkIcon className="size-4" />
            </InputGroupButton>
          ) : (
            <CalendarDaysIcon
              className="size-4 cursor-pointer text-grayscale-opacity-500"
              onClick={() => setOpen(true)}
            />
          )}
        </InputGroupAddon>
      </InputGroup>
      <PopoverContent
        anchor={fieldRef}
        className="p-0"
        sideOffset={8}
      >
        <Calendar
          mode="single"
          captionLayout="dropdown"
          startMonth={new Date(2000, 0)}
          endMonth={new Date(2035, 11)}
          defaultMonth={date}
          selected={date}
          onSelect={(next) => {
            setDate(next);
            if (next) setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
