import { afterEach, describe, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { page as screen } from 'vitest/browser';
import './tailwind-coexistence.css';

function resolveColor(tokenValue: string): string {
  const probe = document.createElement('span');
  probe.style.color = tokenValue;
  document.body.append(probe);
  const resolved = getComputedStyle(probe).color;
  probe.remove();
  return resolved;
}

afterEach(() => {
  document.documentElement.classList.remove('dark');
});

describe('@fed/vital-contract styles + Tailwind v4 coexistence', () => {
  test('component defaults survive Tailwind Preflight across all 5 components', async () => {
    await render(
      <div className="p-6" style={{ width: '480px' }}>
        <div data-slot="card" data-testid="card">
          <div data-slot="card-header" data-testid="card-header">
            <h3 data-slot="card-title" data-testid="card-title">
              Project settings
            </h3>
            <p data-slot="card-description" data-testid="card-desc">
              Configure workspace defaults.
            </p>
          </div>

          <div data-slot="card-content">
            <div data-slot="field" data-testid="field">
              <label
                htmlFor="name-input"
                data-slot="field-label"
                data-required="true"
                data-testid="field-label"
              >
                Name
              </label>
              <input
                id="name-input"
                data-slot="input"
                data-testid="input-solid"
                defaultValue="Vital"
              />
            </div>

            <input
              aria-label="Ghost input"
              data-slot="input"
              data-appearance="ghost"
              data-testid="input-ghost"
            />
            <input
              aria-label="Invalid input"
              data-slot="input"
              aria-invalid="true"
              data-testid="input-invalid"
            />
            <input
              aria-label="Disabled input"
              data-slot="input"
              disabled
              data-testid="input-disabled"
            />

            <button
              type="button"
              role="switch"
              aria-checked="false"
              data-slot="switch"
              data-testid="switch-off"
            >
              <span data-slot="switch-thumb" />
            </button>
            <button
              type="button"
              role="switch"
              aria-checked="true"
              data-slot="switch"
              data-checked=""
              data-testid="switch-on"
            >
              <span
                data-slot="switch-thumb"
                data-checked=""
                data-testid="switch-thumb-on"
              />
            </button>

            <button
              type="button"
              data-slot="select-trigger"
              data-testid="select-trigger"
            >
              <span data-slot="select-value">Region</span>
            </button>
          </div>

          <div data-slot="card-footer">
            <button
              type="button"
              data-slot="button"
              data-testid="btn-primary"
            >
              Save
            </button>
            <button
              type="button"
              data-slot="button"
              data-theme="default"
              data-testid="btn-default"
            >
              Cancel
            </button>
            <button
              type="button"
              data-slot="button"
              data-size="lg"
              data-testid="btn-lg"
            >
              Submit
            </button>
            <button
              type="button"
              data-slot="button"
              data-variant="ghost"
              data-testid="btn-ghost"
            >
              Ghost
            </button>
            <button
              type="button"
              data-slot="button"
              data-variant="text"
              data-testid="btn-text-neutral"
            >
              Text
            </button>
            <button
              type="button"
              data-slot="button"
              data-variant="text"
              data-theme="primary"
              data-testid="btn-text-primary"
            >
              Primary text
            </button>
          </div>
        </div>
      </div>,
    );

    // Card
    const card = getComputedStyle(screen.getByTestId('card').element());
    expect(card.borderRadius).toBe('4px');
    expect(card.backgroundColor).toBe(resolveColor('var(--background)'));
    expect(card.boxShadow).not.toBe('none');
    const cardHeader = getComputedStyle(
      screen.getByTestId('card-header').element(),
    );
    expect(cardHeader.padding).toBe('12px 16px');

    // Field required dot floats out of flow: label text stays flush with input
    const labelEl = screen.getByTestId('field-label').element();
    const inputEl = screen.getByTestId('input-solid').element();
    const labelRect = labelEl.getBoundingClientRect();
    const inputRect = inputEl.getBoundingClientRect();
    expect(Math.abs(labelRect.left - inputRect.left)).toBeLessThanOrEqual(
      0.5,
    );
    const requiredDot = getComputedStyle(labelEl, '::before');
    expect(requiredDot.position).toBe('absolute');
    expect(requiredDot.left).toBe('-8px');
    expect(requiredDot.backgroundColor).toBe(
      resolveColor('var(--destructive-500)'),
    );

    // Input states
    const inputSolid = getComputedStyle(inputEl);
    expect(inputSolid.height).toBe('32px');
    expect(inputSolid.borderTopWidth).toBe('1px');
    expect(inputSolid.borderTopColor).toBe(
      resolveColor('var(--grayscale-opacity-300)'),
    );

    const inputGhost = getComputedStyle(
      screen.getByTestId('input-ghost').element(),
    );
    expect(inputGhost.borderTopColor).toBe('rgba(0, 0, 0, 0)');

    const inputInvalid = getComputedStyle(
      screen.getByTestId('input-invalid').element(),
    );
    expect(inputInvalid.borderTopColor).toBe(
      resolveColor('var(--destructive-500)'),
    );

    const inputDisabled = getComputedStyle(
      screen.getByTestId('input-disabled').element(),
    );
    expect(inputDisabled.backgroundColor).toBe(
      resolveColor('var(--grayscale-opacity-200)'),
    );

    // Switch unchecked / checked
    const switchOff = getComputedStyle(
      screen.getByTestId('switch-off').element(),
    );
    expect(switchOff.width).toBe('44px');
    expect(switchOff.height).toBe('24px');
    expect(switchOff.backgroundColor).toBe(
      resolveColor('var(--grayscale-opacity-200)'),
    );

    const switchOn = getComputedStyle(
      screen.getByTestId('switch-on').element(),
    );
    expect(switchOn.backgroundColor).toBe(
      resolveColor('var(--primary-500)'),
    );
    const thumbOn = getComputedStyle(
      screen.getByTestId('switch-thumb-on').element(),
    );
    expect(thumbOn.transform).toBe('matrix(1, 0, 0, 1, 18, 0)');

    // Select trigger + auto chevron
    const selectTriggerEl = screen.getByTestId('select-trigger').element();
    const selectTrigger = getComputedStyle(selectTriggerEl);
    expect(selectTrigger.height).toBe('32px');
    expect(selectTrigger.borderTopWidth).toBe('1px');
    expect(selectTrigger.padding).toBe('8px 6px 8px 12px');
    const chevron = getComputedStyle(selectTriggerEl, '::after');
    expect(chevron.width).toBe('20px');
    expect(chevron.height).toBe('20px');

    // Button variants & sizes
    const btnPrimary = getComputedStyle(
      screen.getByTestId('btn-primary').element(),
    );
    expect(btnPrimary.height).toBe('30px');
    expect(btnPrimary.padding).toBe('0px 16px');
    expect(btnPrimary.borderRadius).toBe('15px');
    expect(btnPrimary.backgroundImage).toContain('linear-gradient');
    expect(btnPrimary.color).toBe('rgb(255, 255, 255)');

    const btnDefault = getComputedStyle(
      screen.getByTestId('btn-default').element(),
    );
    expect(btnDefault.borderTopWidth).toBe('1px');
    expect(btnDefault.backgroundColor).toBe(
      resolveColor('var(--background)'),
    );

    const btnLg = getComputedStyle(screen.getByTestId('btn-lg').element());
    expect(btnLg.height).toBe('32px');
    expect(btnLg.borderRadius).toBe('16px');
    expect(btnLg.boxShadow).not.toBe('none');

    const btnGhost = getComputedStyle(
      screen.getByTestId('btn-ghost').element(),
    );
    expect(btnGhost.backgroundImage).toBe('none');
    expect(btnGhost.color).toBe(resolveColor('var(--primary-500)'));

    const btnTextNeutral = getComputedStyle(
      screen.getByTestId('btn-text-neutral').element(),
    );
    expect(btnTextNeutral.height).toBe('28px');
    expect(btnTextNeutral.padding).toBe('0px');
    expect(btnTextNeutral.color).toBe(
      resolveColor('var(--grayscale-opacity-800)'),
    );

    const btnTextPrimary = getComputedStyle(
      screen.getByTestId('btn-text-primary').element(),
    );
    expect(btnTextPrimary.color).toBe(resolveColor('var(--primary-500)'));
  });

  test('Tailwind utilities override @layer components cleanly without !important', async () => {
    await render(
      <div style={{ width: '400px' }}>
        <div
          data-slot="card"
          data-testid="card-override"
          className="max-w-xs rounded-none border border-primary-500 shadow-none"
        >
          <div data-slot="card-content" className="p-6" data-testid="card-content-override">
            <div data-slot="field" className="gap-3" data-testid="field-override">
              <input
                aria-label="Override input"
                data-slot="input"
                data-testid="input-override"
                className="h-10 w-60 border-primary-500 px-4"
              />
            </div>

            <button
              type="button"
              role="switch"
              aria-checked="true"
              data-slot="switch"
              data-checked=""
              data-testid="switch-override"
              className="bg-success-500"
            >
              <span data-slot="switch-thumb" data-checked="" />
            </button>

            <button
              type="button"
              data-slot="select-trigger"
              data-testid="select-override"
              className="h-10 w-48"
            >
              <span data-slot="select-value">Region</span>
            </button>

            <button
              type="button"
              data-slot="button"
              data-variant="default"
              data-theme="primary"
              data-testid="btn-override"
              className="h-10 w-full rounded-none bg-none bg-success-500 px-8 text-grayscale-900"
            >
              Full Width
            </button>
          </div>
        </div>
      </div>,
    );

    const card = getComputedStyle(
      screen.getByTestId('card-override').element(),
    );
    expect(card.maxWidth).toBe('320px');
    expect(card.borderRadius).toBe('0px');
    // Tailwind v4 `shadow-none` composes transparent 0px shadow layers;
    // verify var(--shadow-emphasis) was completely replaced.
    const visibleShadows = card.boxShadow
      .split(/,(?![^(]*\))/)
      .map((s) => s.trim())
      .filter((s) => s !== 'none' && s !== 'rgba(0, 0, 0, 0) 0px 0px 0px 0px');
    expect(visibleShadows).toEqual([]);
    expect(card.borderTopColor).toBe(resolveColor('var(--primary-500)'));

    const cardContent = getComputedStyle(
      screen.getByTestId('card-content-override').element(),
    );
    expect(cardContent.padding).toBe('24px');

    const field = getComputedStyle(
      screen.getByTestId('field-override').element(),
    );
    expect(field.rowGap).toBe('12px');

    const input = getComputedStyle(
      screen.getByTestId('input-override').element(),
    );
    expect(input.height).toBe('40px');
    expect(input.width).toBe('240px');
    expect(input.paddingLeft).toBe('16px');
    expect(input.borderTopColor).toBe(resolveColor('var(--primary-500)'));

    // Beats compound [data-slot='switch'][data-checked]
    const sw = getComputedStyle(
      screen.getByTestId('switch-override').element(),
    );
    expect(sw.backgroundColor).toBe(resolveColor('var(--success-500)'));

    const select = getComputedStyle(
      screen.getByTestId('select-override').element(),
    );
    expect(select.width).toBe('192px');
    expect(select.height).toBe('40px');

    // Beats compound [data-slot='button'][data-variant='default'][data-theme='primary']
    const btnEl = screen.getByTestId('btn-override').element();
    const btn = getComputedStyle(btnEl);
    expect(btn.height).toBe('40px');
    expect(btn.paddingLeft).toBe('32px');
    expect(btn.borderRadius).toBe('0px');
    expect(btn.backgroundImage).toBe('none');
    expect(btn.backgroundColor).toBe(resolveColor('var(--success-500)'));
    expect(btn.color).toBe(resolveColor('var(--grayscale-900)'));
    // Full width inside card-content (320px - 2px border - 48px padding = 270px)
    expect(btnEl.getBoundingClientRect().width).toBeCloseTo(270, 0);
  });

  test('dark mode switches tokens and supports dark:* Tailwind overrides', async () => {
    document.documentElement.classList.add('dark');

    await render(
      <div>
        <div data-slot="card" data-testid="dark-card">
          <div data-slot="card-content">
            <button
              type="button"
              data-slot="button"
              data-theme="default"
              data-testid="dark-btn-default"
            >
              Default
            </button>
            <button
              type="button"
              data-slot="button"
              data-theme="default"
              data-testid="dark-btn-override"
              className="dark:bg-grayscale-800"
            >
              Dark Override
            </button>
          </div>
        </div>
      </div>,
    );

    expect(
      getComputedStyle(screen.getByTestId('dark-card').element())
        .backgroundColor,
    ).toBe('rgb(35, 35, 39)');

    expect(
      getComputedStyle(screen.getByTestId('dark-btn-default').element())
        .backgroundColor,
    ).toBe('rgb(35, 35, 39)');

    expect(
      getComputedStyle(screen.getByTestId('dark-btn-override').element())
        .backgroundColor,
    ).toBe(resolveColor('var(--grayscale-800)'));
  });
});
