import '@fed/vital-contract/web';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { page as screen, userEvent } from 'vitest/browser';
import './tailwind-coexistence.css';

function resolveColor(tokenValue: string): string {
  const probe = document.createElement('span');
  probe.style.color = tokenValue;
  document.body.append(probe);
  const resolved = getComputedStyle(probe).color;
  probe.remove();
  return resolved;
}

let host: HTMLDivElement | undefined;

async function mountHtml(html: string): Promise<HTMLDivElement> {
  host = document.createElement('div');
  host.innerHTML = html;
  document.body.append(host);
  // @ui-sdk/web flushes part registration & data-slot attributes on a microtask.
  await Promise.resolve();
  return host;
}

afterEach(() => {
  host?.remove();
  host = undefined;
});

describe('@fed/vital-contract/web live @ui-sdk/web integration', () => {
  test('standard custom elements (<ui-*>) render with styles.css above @layer ui-sdk', async () => {
    await mountHtml(`
      <div class="flex w-[420px] flex-col gap-4 p-4">
        <ui-field name="email" data-testid="web-field">
          <ui-field-label data-testid="web-field-label">Email</ui-field-label>
          <ui-input>
            <input data-testid="web-input" required value="team@vital.design" />
          </ui-input>
        </ui-field>

        <ui-field data-orientation="horizontal" data-testid="web-switch-field">
          <ui-field-label>Notifications</ui-field-label>
          <ui-switch aria-label="Notifications" data-testid="web-switch">
            <ui-switch-thumb data-testid="web-switch-thumb"></ui-switch-thumb>
          </ui-switch>
        </ui-field>

        <ui-select default-value="taipei">
          <ui-select-trigger>
            <button type="button" data-testid="web-select-trigger">
              <ui-select-value placeholder="Choose region"></ui-select-value>
            </button>
          </ui-select-trigger>
          <ui-select-content side-offset="4" align-item-with-trigger="false">
            <ui-select-item value="taipei">
              <ui-select-item-text>Taipei</ui-select-item-text>
              <ui-select-item-indicator></ui-select-item-indicator>
            </ui-select-item>
            <ui-select-item value="tokyo">
              <ui-select-item-text>Tokyo</ui-select-item-text>
              <ui-select-item-indicator></ui-select-item-indicator>
            </ui-select-item>
          </ui-select-content>
        </ui-select>

        <ui-button>
          <button type="button" data-testid="web-button" class="h-10 w-full rounded-none">
            Save
          </button>
        </ui-button>
      </div>
    `);

    // 1. @layer components (display: flex) beats @layer ui-sdk (display: block) on <ui-field>
    const fieldEl = screen.getByTestId('web-field').element();
    expect(getComputedStyle(fieldEl).display).toBe('flex');
    const switchFieldEl = screen.getByTestId('web-switch-field').element();
    expect(getComputedStyle(switchFieldEl).flexDirection).toBe('row');

    // Required dot geometry matches React
    const labelEl = screen.getByTestId('web-field-label').element();
    const inputEl = screen.getByTestId('web-input').element();
    expect(labelEl).toHaveAttribute('data-required');
    expect(
      Math.abs(
        labelEl.getBoundingClientRect().left -
          inputEl.getBoundingClientRect().left,
      ),
    ).toBeLessThanOrEqual(0.5);

    // 2. <ui-switch> click toggles data-checked and primary color
    const switchLocator = screen.getByTestId('web-switch');
    const switchEl = switchLocator.element();
    expect(getComputedStyle(switchEl).backgroundColor).toBe(
      resolveColor('var(--grayscale-opacity-200)'),
    );
    await userEvent.click(switchLocator);
    expect(switchEl).toHaveAttribute('data-checked');
    await expect
      .poll(() => getComputedStyle(switchEl).backgroundColor)
      .toBe(resolveColor('var(--primary-500)'));

    // 3. <ui-select> opens and selects Tokyo
    const triggerLocator = screen.getByTestId('web-select-trigger');
    const triggerEl = triggerLocator.element();
    expect(triggerEl).toHaveTextContent('Taipei');
    await userEvent.click(triggerLocator);
    expect(triggerEl).toHaveAttribute('data-open');
    await userEvent.click(screen.getByRole('option', { name: 'Tokyo' }));
    expect(triggerEl).toHaveTextContent('Tokyo');

    // 4. Tailwind utilities override <ui-button>
    const btnEl = screen.getByTestId('web-button').element();
    expect(getComputedStyle(btnEl).height).toBe('40px');
    expect(getComputedStyle(btnEl).borderRadius).toBe('0px');
  });

  test('<vd-split-button> custom element shares the exact splitButton primitive & CSS', async () => {
    await mountHtml(`
      <div class="p-4">
        <vd-split-button theme="primary" size="lg" data-testid="web-split-root">
          <vd-split-button-action>
            <button type="button" data-testid="web-split-action">Publish</button>
          </vd-split-button-action>
          <vd-split-button-separator></vd-split-button-separator>
          <vd-split-button-trigger>
            <button type="button" data-testid="web-split-trigger"></button>
          </vd-split-button-trigger>
        </vd-split-button>
      </div>
    `);

    const rootEl = screen.getByTestId('web-split-root').element();
    const actionLocator = screen.getByTestId('web-split-action');
    const triggerLocator = screen.getByTestId('web-split-trigger');
    const triggerEl = triggerLocator.element();

    const onAction = vi.fn();
    const onOpenChange = vi.fn();
    rootEl.addEventListener('action', onAction);
    rootEl.addEventListener('openchange', onOpenChange);

    // Identical computed geometry & primary lg gradient/shadow as React version
    const rootStyle = getComputedStyle(rootEl);
    expect(rootEl).toHaveAttribute('data-slot', 'split-button');
    expect(rootStyle.display).toBe('inline-flex');
    expect(rootStyle.height).toBe('32px');
    expect(rootStyle.borderRadius).toBe('16px');
    expect(rootStyle.backgroundImage).toContain('linear-gradient');
    expect(rootStyle.boxShadow).not.toBe('none');

    // Action press fires custom element `action` event
    await userEvent.click(actionLocator);
    expect(onAction).toHaveBeenCalledTimes(1);

    // Trigger press toggles open state & fires `openchange` event
    await userEvent.click(triggerLocator);
    expect(onOpenChange).toHaveBeenCalledTimes(1);
    expect(rootEl).toHaveAttribute('data-open');
    expect(triggerEl).toHaveAttribute('aria-expanded', 'true');
    expect(triggerEl).toHaveAttribute('aria-label', 'Collapse options');
    expect(getComputedStyle(triggerEl, '::after').width).toBe('20px');

    // Escape closes
    await userEvent.keyboard('{Escape}');
    expect(triggerEl).toHaveAttribute('aria-expanded', 'false');
    expect(rootEl).not.toHaveAttribute('data-open');
  });

  test('<ui-checkbox>, <ui-radio-group>, <ui-tabs>, and <ui-dialog> work identically in Web Components', async () => {
    await mountHtml(`
      <div class="flex w-[480px] flex-col gap-4 p-4">
        <ui-checkbox aria-label="Agree" data-testid="web-checkbox">
          <ui-checkbox-indicator data-testid="web-checkbox-ind"></ui-checkbox-indicator>
        </ui-checkbox>

        <ui-radio-group default-value="a" aria-label="Tier">
          <ui-radio value="a" aria-label="Option A" data-testid="web-radio-a">
            <ui-radio-indicator></ui-radio-indicator>
          </ui-radio>
          <ui-radio value="b" aria-label="Option B" data-testid="web-radio-b">
            <ui-radio-indicator></ui-radio-indicator>
          </ui-radio>
        </ui-radio-group>

        <ui-tabs default-value="one" data-variant="pill">
          <ui-tabs-list data-testid="web-tabs-list">
            <ui-tabs-tab value="one"><button type="button" data-testid="web-tab-one">One</button></ui-tabs-tab>
            <ui-tabs-tab value="two"><button type="button" data-testid="web-tab-two">Two</button></ui-tabs-tab>
          </ui-tabs-list>
          <ui-tabs-panel value="one" data-testid="web-panel-one">Panel one</ui-tabs-panel>
          <ui-tabs-panel value="two" data-testid="web-panel-two">Panel two</ui-tabs-panel>
        </ui-tabs>

        <ui-dialog>
          <ui-dialog-trigger>
            <button type="button" data-slot="button" data-testid="web-open-dialog">Open</button>
          </ui-dialog-trigger>
          <ui-dialog-backdrop></ui-dialog-backdrop>
          <ui-dialog-content data-size="small" data-testid="web-dialog-content">
            <div data-slot="dialog-header">
              <ui-dialog-title data-testid="web-dialog-title">Web Dialog</ui-dialog-title>
              <ui-dialog-close><button type="button" aria-label="Close" data-testid="web-dialog-close"></button></ui-dialog-close>
            </div>
            <div data-slot="dialog-body">Body text</div>
          </ui-dialog-content>
        </ui-dialog>
      </div>
    `);

    // Checkbox toggle
    const cbLocator = screen.getByTestId('web-checkbox');
    const cbEl = cbLocator.element();
    await userEvent.click(cbLocator);
    expect(cbEl).toHaveAttribute('data-checked');
    await expect
      .poll(() => getComputedStyle(cbEl).backgroundColor)
      .toBe(resolveColor('var(--primary-500)'));

    // Radio selection
    const radioB = screen.getByTestId('web-radio-b');
    await userEvent.click(radioB);
    expect(radioB.element()).toHaveAttribute('data-checked');
    expect(screen.getByTestId('web-radio-a').element()).not.toHaveAttribute(
      'data-checked',
    );

    // Tabs (pill variant) display: flex beats @layer ui-sdk display: block
    const tabsListEl = screen.getByTestId('web-tabs-list').element();
    expect(getComputedStyle(tabsListEl).display).toBe('flex');
    const tabTwoLocator = screen.getByTestId('web-tab-two');
    await userEvent.click(tabTwoLocator);
    expect(tabTwoLocator.element()).toHaveAttribute('data-selected');
    expect(screen.getByTestId('web-panel-two').element()).toBeVisible();
    await expect
      .poll(() => getComputedStyle(tabTwoLocator.element()).backgroundColor)
      .toBe(resolveColor('var(--primary-50)'));

    // Dialog open & close
    await userEvent.click(screen.getByTestId('web-open-dialog'));
    const dialogEl = screen.getByTestId('web-dialog-content').element();
    expect(dialogEl).toBeVisible();
    expect(dialogEl.getBoundingClientRect().width).toBeCloseTo(360, 0);
    expect(
      getComputedStyle(screen.getByTestId('web-dialog-title').element()).color,
    ).toBe(resolveColor('var(--grayscale-opacity-800)'));
    await userEvent.click(screen.getByTestId('web-dialog-close'));
    await expect
      .poll(() => dialogEl.hasAttribute('hidden'))
      .toBe(true);
  });

  test('renders Separator, Popover, Tooltip, and Menu custom elements with hidden/open styles', async () => {
    await mountHtml(`
      <div style="display:flex;flex-direction:column;gap:20px;padding:48px;">
        <ui-separator data-testid="web-sep-h"></ui-separator>
        <div style="display:flex;align-items:center;gap:12px;height:24px;">
          <span>A</span>
          <ui-separator orientation="vertical" data-testid="web-sep-v"></ui-separator>
          <span>B</span>
        </div>

        <ui-popover>
          <ui-popover-trigger>
            <button type="button" data-slot="button" data-variant="outline" data-testid="web-popover-trigger">
              Web Popover
            </button>
          </ui-popover-trigger>
          <ui-popover-content side="bottom" data-testid="web-popover-content">
            <ui-popover-arrow></ui-popover-arrow>
            <ui-popover-title>Web Title</ui-popover-title>
            <ui-popover-description>Web Description</ui-popover-description>
            <ui-popover-close>
              <button type="button" aria-label="Close" data-testid="web-popover-close"></button>
            </ui-popover-close>
          </ui-popover-content>
        </ui-popover>

        <ui-tooltip delay="0">
          <ui-tooltip-trigger>
            <button type="button" data-slot="button" data-variant="outline" data-testid="web-tooltip-trigger">
              Web Tooltip
            </button>
          </ui-tooltip-trigger>
          <ui-tooltip-content side="top" data-testid="web-tooltip-content">
            <ui-tooltip-arrow></ui-tooltip-arrow>
            Tooltip text
          </ui-tooltip-content>
        </ui-tooltip>

        <ui-menu>
          <ui-menu-trigger>
            <button type="button" data-slot="button" data-variant="outline" data-testid="web-menu-trigger">
              Web Menu
            </button>
          </ui-menu-trigger>
          <ui-menu-content data-testid="web-menu-content">
            <ui-menu-group-label>Options</ui-menu-group-label>
            <ui-menu-checkbox-item value="pin" close-on-select="false" data-testid="web-menu-check">
              <ui-menu-item-indicator data-testid="web-menu-check-ind"></ui-menu-item-indicator>
              Pin tab
            </ui-menu-checkbox-item>
            <ui-menu-separator></ui-menu-separator>
            <ui-menu-item destructive data-testid="web-menu-delete">Delete</ui-menu-item>
          </ui-menu-content>
        </ui-menu>
      </div>
    `);

    // Separator
    const sepH = screen.getByTestId('web-sep-h').element();
    const sepV = screen.getByTestId('web-sep-v').element();
    expect(sepH.getBoundingClientRect().height).toBeCloseTo(1, 0);
    expect(sepV.getBoundingClientRect().width).toBeCloseTo(1, 0);
    expect(getComputedStyle(sepH).backgroundColor).toBe(
      resolveColor('var(--grayscale-opacity-200)'),
    );

    // Closed popups must actually have display: none (not overridden by @layer components)
    const popoverContent = screen.getByTestId('web-popover-content').element();
    const tooltipContent = screen.getByTestId('web-tooltip-content').element();
    const menuContent = screen.getByTestId('web-menu-content').element();
    expect(getComputedStyle(popoverContent).display).toBe('none');
    expect(getComputedStyle(tooltipContent).display).toBe('none');
    expect(getComputedStyle(menuContent).display).toBe('none');

    // Popover open & close
    await userEvent.click(screen.getByTestId('web-popover-trigger'));
    expect(popoverContent).toBeVisible();
    await userEvent.click(screen.getByTestId('web-popover-close'));
    await expect
      .poll(() => getComputedStyle(popoverContent).display)
      .toBe('none');

    // Tooltip hover open
    await userEvent.hover(screen.getByTestId('web-tooltip-trigger'));
    await expect.element(screen.getByTestId('web-tooltip-content')).toBeVisible();
    expect(getComputedStyle(tooltipContent).backgroundColor).toBe(
      resolveColor('var(--grayscale-700)'),
    );
    await userEvent.unhover(screen.getByTestId('web-tooltip-trigger'));

    // Menu open, checkbox indicator hidden when unchecked & visible when checked, destructive color
    await userEvent.click(screen.getByTestId('web-menu-trigger'));
    expect(menuContent).toBeVisible();
    const checkInd = screen.getByTestId('web-menu-check-ind').element();
    expect(getComputedStyle(checkInd).display).toBe('none');
    await userEvent.click(screen.getByTestId('web-menu-check'));
    expect(screen.getByTestId('web-menu-check').element()).toHaveAttribute('data-checked');
    expect(getComputedStyle(checkInd).display).toBe('grid');
    expect(getComputedStyle(screen.getByTestId('web-menu-delete').element()).color).toBe(
      resolveColor('var(--destructive-500)'),
    );
  });
});
