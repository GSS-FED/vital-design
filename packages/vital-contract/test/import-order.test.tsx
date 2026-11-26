import { describe, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { page as screen } from 'vitest/browser';
import './reversed-order.css';

describe('@fed/vital-contract imported BEFORE Tailwind v4', () => {
  test('layer order keeps component styles above Preflight and below utilities', async () => {
    await render(
      <div style={{ width: '320px' }}>
        <button type="button" data-slot="button" data-testid="btn-base">
          Save
        </button>
        <button
          type="button"
          data-slot="button"
          data-testid="btn-utility"
          className="h-10 w-full rounded-none bg-none bg-success-500"
        >
          Override
        </button>
        <input
          aria-label="Field input"
          data-slot="input"
          data-testid="input-base"
        />
      </div>,
    );

    // If @layer order were missing, Tailwind Preflight (@layer base) imported second
    // would override @layer components and wipe padding/background/border.
    const btnBase = getComputedStyle(
      screen.getByTestId('btn-base').element(),
    );
    expect(btnBase.height).toBe('30px');
    expect(btnBase.padding).toBe('0px 16px');
    expect(btnBase.backgroundImage).toContain('linear-gradient');

    const inputBase = getComputedStyle(
      screen.getByTestId('input-base').element(),
    );
    expect(inputBase.height).toBe('32px');
    expect(inputBase.borderTopWidth).toBe('1px');

    // Tailwind utilities still beat @layer components.
    const btnUtilEl = screen.getByTestId('btn-utility').element();
    const btnUtil = getComputedStyle(btnUtilEl);
    expect(btnUtil.height).toBe('40px');
    expect(btnUtil.borderRadius).toBe('0px');
    expect(btnUtil.backgroundImage).toBe('none');
    expect(btnUtilEl.getBoundingClientRect().width).toBeCloseTo(320, 0);
  });
});
