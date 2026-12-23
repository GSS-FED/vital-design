import { describe, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { page as screen } from 'vitest/browser';
import './standalone-components.css';

describe('standalone per-component CSS imports', () => {
  test('button.css and select.css work independently with plain Tailwind v4 (no generated.css)', async () => {
    await render(
      <div>
        <button
          type="button"
          data-slot="button"
          data-testid="standalone-btn-default"
        >
          Default
        </button>
        <button
          type="button"
          data-slot="button"
          data-testid="standalone-btn"
          className="h-10 bg-none bg-emerald-500"
        >
          Save
        </button>
        <button
          type="button"
          data-slot="select-trigger"
          data-testid="standalone-select"
          className="w-48"
        >
          <span data-slot="select-value">Region</span>
        </button>
      </div>,
    );

    // Vittal Design --radius-lg (15px) wins over Tailwind default --radius-lg (0.5rem)
    const defaultBtn = getComputedStyle(
      screen.getByTestId('standalone-btn-default').element(),
    );
    expect(defaultBtn.height).toBe('30px');
    expect(defaultBtn.borderRadius).toBe('15px');
    expect(defaultBtn.backgroundImage).toContain('linear-gradient');

    // Standard Tailwind v4 utilities override @layer components without generated.css
    const btn = getComputedStyle(
      screen.getByTestId('standalone-btn').element(),
    );
    expect(btn.height).toBe('40px');
    expect(btn.padding).toBe('0px 16px');
    expect(btn.backgroundImage).toBe('none');
    expect(btn.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');

    const selectEl = screen
      .getByTestId('standalone-select')
      .element();
    const select = getComputedStyle(selectEl);
    expect(select.width).toBe('192px');
    expect(select.height).toBe('32px');
    expect(select.borderTopWidth).toBe('1px');
    // Verify icons.css was pulled in by select.css
    const chevron = getComputedStyle(selectEl, '::after');
    expect(chevron.width).toBe('20px');
    expect(chevron.maskImage).toContain('data:image/svg+xml');
  });
});
