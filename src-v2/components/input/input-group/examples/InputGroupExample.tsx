'use client';

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/input/input-group/InputGroup';
import { MagnifyingGlassIcon } from '@/icons/MagnifyingGlassIcon';
import { XmarkIcon } from '@/icons/XmarkIcon';
import { useRef, useState } from 'react';

export function InputGroupExample() {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <InputGroup className="w-112.5">
      <InputGroupAddon>
        <MagnifyingGlassIcon className="size-4.5" />
      </InputGroupAddon>
      <InputGroupInput
        ref={inputRef}
        aria-label="Search"
        placeholder="Search..."
        value={query}
        onValueChange={setQuery}
      />
      {query && (
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            aria-label="Clear"
            size="icon-xs"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
          >
            <XmarkIcon className="size-3.5" />
          </InputGroupButton>
        </InputGroupAddon>
      )}
    </InputGroup>
  );
}
