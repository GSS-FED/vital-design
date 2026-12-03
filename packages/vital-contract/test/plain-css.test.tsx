import { describe, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { page as screen } from 'vitest/browser';
import './plain-css.css';

describe('@fed/vital-contract without Tailwind', () => {
  test('renders components with tokens.css and yields to unlayered consumer CSS', async () => {
    await render(
      <div style={{ width: '360px' }}>
        <div data-slot="card" data-testid="plain-card">
          <div data-slot="card-content">
            <button
              type="button"
              data-slot="button"
              data-testid="plain-btn"
            >
              Default
            </button>
            <button
              type="button"
              data-slot="button"
              data-variant="default"
              data-theme="primary"
              data-testid="plain-btn-override"
              className="consumer-wide-button"
            >
              Consumer Override
            </button>
          </div>
        </div>
      </div>,
    );

    const card = getComputedStyle(
      screen.getByTestId('plain-card').element(),
    );
    expect(card.borderRadius).toBe('4px');
    expect(card.boxShadow).not.toBe('none');

    const btn = getComputedStyle(
      screen.getByTestId('plain-btn').element(),
    );
    expect(btn.height).toBe('30px');
    expect(btn.borderRadius).toBe('15px');
    expect(btn.backgroundImage).toContain('linear-gradient');

    // Unlayered .consumer-wide-button beats layered compound selector
    const overrideEl = screen
      .getByTestId('plain-btn-override')
      .element();
    const override = getComputedStyle(overrideEl);
    expect(override.width).toBe('220px');
    expect(override.borderRadius).toBe('0px');
  });

  // src-v2 writes data-color="default"; it must look like no data-color.
  test('treats a written default value like an omitted one', async () => {
    await render(
      <div>
        <span data-slot="avatar" data-testid="avatar-none">
          王
        </span>
        <span
          data-slot="avatar"
          data-color="default"
          data-testid="avatar-default"
        >
          王
        </span>
      </div>,
    );
    const look = (id: string) => {
      const s = getComputedStyle(screen.getByTestId(id).element());
      return [s.backgroundColor, s.borderTopColor, s.color];
    };
    expect(look('avatar-default')).toEqual(look('avatar-none'));
  });
});
