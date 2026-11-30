'use client';

import { Chip } from '@/components/chip/Chip';
import { useState } from 'react';

const categories = ['Hardware', 'Software', 'Network', 'Account'];

export function ChipExample() {
  const [selected, setSelected] = useState<string[]>(['Hardware']);

  return (
    <div
      role="group"
      aria-label="Ticket category filter"
      className="flex flex-wrap gap-2"
    >
      {categories.map((category) => (
        <Chip
          key={category}
          selected={selected.includes(category)}
          onChange={(next) =>
            setSelected((current) =>
              next
                ? [...current, category]
                : current.filter((item) => item !== category),
            )
          }
        >
          {category}
        </Chip>
      ))}
    </div>
  );
}
