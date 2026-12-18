import type { Header } from '@tanstack/react-table';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import {
  ResizeHandle,
  clampedGhostWidth,
  pointerClientX,
} from './components/resize-handle';

type Row = { name: string };

function makeHeader({
  canResize = true,
  mode = 'onEnd',
  minSize = 40,
  maxSize = 200,
}: {
  canResize?: boolean;
  mode?: 'onChange' | 'onEnd';
  minSize?: number;
  maxSize?: number;
} = {}) {
  let size = 100;
  const sizes: number[] = [];
  const resizeHandler = vi.fn();
  const resetSize = vi.fn(() => {
    size = 100;
  });
  const setColumnSizing = vi.fn(
    (
      updater: (
        value: Record<string, number>,
      ) => Record<string, number>,
    ) => {
      size = updater({ name: size }).name ?? size;
      sizes.push(size);
    },
  );
  const table = {
    options: {
      columnResizeMode: mode,
      defaultColumn: { minSize, maxSize },
    },
    setColumnSizing,
  };
  const column = {
    id: 'name',
    columnDef: {},
    getCanResize: () => canResize,
    getIsResizing: () => false,
    getSize: () => size,
    resetSize,
  };
  const header = {
    column,
    getContext: () => ({ table }),
    getResizeHandler: () => resizeHandler,
  } as unknown as Header<Row, unknown>;

  return { header, resetSize, resizeHandler, setColumnSizing, sizes };
}

function renderHandle(options?: Parameters<typeof makeHeader>[0]) {
  const result = makeHeader(options);
  const view = render(
    <div data-slot="table-container">
      <table>
        <thead>
          <tr>
            <th>
              <ResizeHandle
                header={result.header}
                label="Resize name"
              />
            </th>
          </tr>
        </thead>
      </table>
    </div>,
  );
  return { ...result, ...view };
}

describe('resize handle helpers', () => {
  it('reads mouse, active touch, and lifted touch coordinates', () => {
    expect(
      pointerClientX(new MouseEvent('mousemove', { clientX: 12 })),
    ).toBe(12);
    expect(
      pointerClientX({
        touches: [{ clientX: 24 }],
        changedTouches: [],
      } as unknown as TouchEvent),
    ).toBe(24);
    expect(
      pointerClientX({
        touches: [],
        changedTouches: [{ clientX: 42 }],
      } as unknown as TouchEvent),
    ).toBe(42);
  });

  it('clamps the ghost width to the column bounds', () => {
    const ghost = { startX: 0, size: 100, minSize: 40, maxSize: 200 };

    expect(clampedGhostWidth(ghost, 80)).toBe(180);
    expect(clampedGhostWidth(ghost, -100)).toBe(40);
    expect(clampedGhostWidth(ghost, 150)).toBe(200);
  });
});

describe('ResizeHandle', () => {
  it('does not render for a fixed column', () => {
    renderHandle({ canResize: false });
    expect(screen.queryByRole('separator')).not.toBeInTheDocument();
  });

  it('nudges, clamps, and resets with the keyboard', async () => {
    const user = userEvent.setup();
    const { resetSize, sizes } = renderHandle();
    const handle = screen.getByRole('separator', {
      name: 'Resize name',
    });

    handle.focus();
    await user.keyboard(
      '{ArrowRight}{Shift>}{ArrowRight}{/Shift}{ArrowLeft}',
    );
    expect(sizes).toEqual([108, 148, 140]);

    await user.keyboard('{Home}');
    expect(resetSize).toHaveBeenCalledOnce();
  });

  it('tracks an onEnd mouse drag and clears the guide on release', () => {
    const { resizeHandler } = renderHandle();
    const handle = screen.getByRole('separator', {
      name: 'Resize name',
    });

    fireEvent.mouseDown(handle, { clientX: 10 });
    expect(resizeHandler).toHaveBeenCalled();
    expect(handle).toHaveAttribute('data-guide', 'true');

    fireEvent.mouseMove(window, { clientX: 90 });
    expect(handle).toHaveStyle({ transform: 'translateX(80px)' });

    fireEvent.mouseUp(window);
    expect(handle).not.toHaveAttribute('data-guide');
    expect(handle).toHaveStyle({ transform: '' });
  });

  it('commits an onEnd touch drag from changedTouches', () => {
    const { setColumnSizing } = renderHandle();
    const handle = screen.getByRole('separator', {
      name: 'Resize name',
    });

    fireEvent.touchStart(handle, { touches: [{ clientX: 10 }] });
    fireEvent.touchMove(window, { touches: [{ clientX: 50 }] });
    expect(handle).toHaveStyle({ transform: 'translateX(40px)' });

    fireEvent.touchEnd(window, {
      touches: [],
      changedTouches: [{ clientX: 42 }],
    });
    expect(setColumnSizing).toHaveBeenCalled();
    expect(handle).not.toHaveAttribute('data-guide');
  });

  it('starts an onChange drag without moving a ghost guide', () => {
    const { resizeHandler } = renderHandle({ mode: 'onChange' });
    const handle = screen.getByRole('separator', {
      name: 'Resize name',
    });

    fireEvent.mouseDown(handle, { clientX: 10 });
    fireEvent.mouseMove(window, { clientX: 90 });

    expect(resizeHandler).toHaveBeenCalled();
    expect(handle).toHaveStyle({ transform: '' });
    fireEvent.mouseUp(window);
  });

  it('stops click and double-click propagation', async () => {
    const parentClick = vi.fn();
    const { header, resetSize } = makeHeader();
    const user = userEvent.setup();
    render(
      <div onClick={parentClick}>
        <ResizeHandle header={header} />
      </div>,
    );

    const handle = screen.getByRole('separator', {
      name: 'Resize name column',
    });
    await user.click(handle);
    await user.dblClick(handle);

    expect(parentClick).not.toHaveBeenCalled();
    expect(resetSize).toHaveBeenCalled();
  });
});
