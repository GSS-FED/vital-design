'use client';

import { AngleRightIcon } from '@/icons/AngleRightIcon';
import { type ReactNode, useId, useState } from 'react';

export function MigrationRow({
  cells,
  labels,
  filesLabel,
}: {
  cells: ReactNode[];
  labels: ReactNode[];
  filesLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const [component, oldFile, item, newFile, notes] = cells;
  const removed = newFile === '—';

  return (
    <>
      <tr>
        <td>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpen(!open)}
          >
            <AngleRightIcon className="size-4 shrink-0" />
            <span>
              {component}
              <span className="sr-only"> {filesLabel}</span>
            </span>
          </button>
          {removed && <span className="block">{oldFile}</span>}
        </td>
        <td>{item}</td>
        <td>{notes}</td>
      </tr>
      <tr id={id} hidden={!open}>
        <td colSpan={3}>
          {[1, 3].map((index) => (
            <div key={index}>
              <span>{labels[index]}</span> {cells[index]}
            </div>
          ))}
        </td>
      </tr>
    </>
  );
}
