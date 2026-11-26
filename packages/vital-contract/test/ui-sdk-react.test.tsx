import {
  Button,
  Checkbox,
  CheckboxIndicator,
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Input,
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIndicator,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
  Popover,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  Radio,
  RadioGroup,
  RadioIndicator,
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectTrigger,
  SelectValue,
  Separator,
  SplitButton,
  SplitButtonAction,
  SplitButtonSeparator,
  SplitButtonTrigger,
  Switch,
  SwitchThumb,
  Tabs,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsTab,
  Textarea,
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
} from '@fed/vital-contract/react';
import { describe, expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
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

const REGIONS = [
  { value: 'taipei', label: 'Taipei' },
  { value: 'tokyo', label: 'Tokyo' },
  { value: 'seoul', label: 'Seoul', disabled: true },
];

describe('@fed/vital-contract/react live @ui-sdk/core integration', () => {
  test('standard re-exported components drive live DOM states matching styles.css', async () => {
    await render(
      <div className="flex w-[420px] flex-col gap-4 p-4">
        <Field name="email">
          <FieldLabel data-testid="react-field-label">Email</FieldLabel>
          <Input
            data-testid="react-input"
            required
            defaultValue="team@vital.design"
          />
          <FieldDescription>Primary alert address.</FieldDescription>
        </Field>

        <Field name="url" invalid>
          <FieldLabel>Webhook</FieldLabel>
          <Input data-testid="react-invalid-input" defaultValue="invalid" />
          <FieldError match={true} data-testid="react-field-error">
            Enter a valid URL.
          </FieldError>
        </Field>

        <Field data-orientation="horizontal" data-testid="react-switch-field">
          <FieldLabel>Weekly digest</FieldLabel>
          <Switch aria-label="Weekly digest" data-testid="react-switch">
            <SwitchThumb data-testid="react-switch-thumb" />
          </Switch>
        </Field>

        <Select defaultValue="taipei" items={REGIONS}>
          <SelectTrigger data-testid="react-select-trigger">
            <SelectValue placeholder="Choose region" />
          </SelectTrigger>
          <SelectContent
            sideOffset={4}
            alignItemWithTrigger={false}
            data-testid="react-select-content"
          >
            {REGIONS.map((region) => (
              <SelectItem
                key={region.value}
                value={region.value}
                disabled={region.disabled}
              >
                <SelectItemText>{region.label}</SelectItemText>
                <SelectItemIndicator />
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button
          data-testid="react-button"
          className="h-10 w-full rounded-none"
        >
          Save changes
        </Button>
      </div>,
    );

    // 1. Field + required Input: @ui-sdk/core auto-propagates data-required to FieldLabel
    const labelEl = screen.getByTestId('react-field-label').element();
    const inputEl = screen.getByTestId('react-input').element();
    expect(labelEl).toHaveAttribute('data-required');
    expect(
      Math.abs(
        labelEl.getBoundingClientRect().left -
          inputEl.getBoundingClientRect().left,
      ),
    ).toBeLessThanOrEqual(0.5);
    expect(getComputedStyle(labelEl, '::before').left).toBe('-8px');

    // Invalid Field propagates destructive border to Input
    expect(
      getComputedStyle(screen.getByTestId('react-invalid-input').element())
        .borderTopColor,
    ).toBe(resolveColor('var(--destructive-500)'));
    expect(
      getComputedStyle(screen.getByTestId('react-field-error').element()).color,
    ).toBe(resolveColor('var(--destructive-500)'));

    // 2. Switch: real click toggles data-checked, background color, and thumb translate
    const switchLocator = screen.getByTestId('react-switch');
    const switchEl = switchLocator.element();
    const thumbEl = screen.getByTestId('react-switch-thumb').element();
    expect(switchEl).not.toHaveAttribute('data-checked');
    expect(getComputedStyle(switchEl).backgroundColor).toBe(
      resolveColor('var(--grayscale-opacity-200)'),
    );

    await userEvent.click(switchLocator);
    expect(switchEl).toHaveAttribute('data-checked');
    await expect
      .poll(() => getComputedStyle(switchEl).backgroundColor)
      .toBe(resolveColor('var(--primary-500)'));
    await expect
      .poll(() => getComputedStyle(thumbEl).transform)
      .toBe('matrix(1, 0, 0, 1, 28, 0)');

    // 3. Select: clicking trigger opens popup, rotates chevron, selects Tokyo
    const triggerLocator = screen.getByTestId('react-select-trigger');
    const triggerEl = triggerLocator.element();
    expect(triggerEl).toHaveTextContent('Taipei');

    await userEvent.click(triggerLocator);
    expect(triggerEl).toHaveAttribute('data-open');
    await expect
      .poll(() => getComputedStyle(triggerEl).borderTopColor)
      .toBe(resolveColor('var(--primary-500)'));

    const contentEl = screen.getByTestId('react-select-content').element();
    expect(
      Math.abs(
        contentEl.getBoundingClientRect().width -
          triggerEl.getBoundingClientRect().width,
      ),
    ).toBeLessThanOrEqual(1);

    await userEvent.click(screen.getByRole('option', { name: 'Tokyo' }));
    expect(triggerEl).not.toHaveAttribute('data-open');
    expect(triggerEl).toHaveTextContent('Tokyo');

    // 4. Re-exported Button yields cleanly to Tailwind utilities
    const buttonEl = screen.getByTestId('react-button').element();
    const buttonStyle = getComputedStyle(buttonEl);
    expect(buttonStyle.height).toBe('40px');
    expect(buttonStyle.borderRadius).toBe('0px');
    expect(buttonStyle.backgroundImage).toContain('linear-gradient');
  });

  test('SplitButton custom primitive handles action, open/close, keyboard, disabled, and styles', async () => {
    const onAction = vi.fn();
    const onOpenChange = vi.fn();

    await render(
      <div className="flex items-center gap-4 p-4">
        <SplitButton
          theme="primary"
          size="lg"
          onAction={onAction}
          onOpenChange={onOpenChange}
          data-testid="split-root"
        >
          <SplitButtonAction data-testid="split-action">
            Publish
          </SplitButtonAction>
          <SplitButtonSeparator data-testid="split-sep" />
          <SplitButtonTrigger data-testid="split-trigger" />
        </SplitButton>

        <SplitButton
          theme="dangerous"
          disabled
          onAction={onAction}
          onOpenChange={onOpenChange}
          data-testid="split-disabled"
        >
          <SplitButtonAction data-testid="split-disabled-action">
            Delete
          </SplitButtonAction>
          <SplitButtonSeparator />
          <SplitButtonTrigger data-testid="split-disabled-trigger" />
        </SplitButton>
      </div>,
    );

    const rootEl = screen.getByTestId('split-root').element();
    const actionLocator = screen.getByTestId('split-action');
    const triggerLocator = screen.getByTestId('split-trigger');
    const triggerEl = triggerLocator.element();

    // Geometry & primary lg styles
    const rootStyle = getComputedStyle(rootEl);
    expect(rootEl).toHaveAttribute('data-slot', 'split-button');
    expect(rootEl).toHaveAttribute('role', 'group');
    expect(rootStyle.height).toBe('32px');
    expect(rootStyle.borderRadius).toBe('16px');
    expect(rootStyle.backgroundImage).toContain('linear-gradient');
    expect(rootStyle.boxShadow).not.toBe('none');

    // Primary action press fires onAction without toggling open
    await userEvent.click(actionLocator);
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(triggerEl).toHaveAttribute('aria-expanded', 'false');
    expect(triggerEl).toHaveAttribute('aria-label', 'Expand options');

    // Trigger click toggles open state, updates aria-label, rotates chevron
    await userEvent.click(triggerLocator);
    expect(onOpenChange).toHaveBeenLastCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    );
    expect(rootEl).toHaveAttribute('data-open');
    expect(triggerEl).toHaveAttribute('data-open');
    expect(triggerEl).toHaveAttribute('aria-expanded', 'true');
    expect(triggerEl).toHaveAttribute('aria-label', 'Collapse options');
    expect(getComputedStyle(triggerEl, '::after').width).toBe('20px');

    // Escape closes when open
    await userEvent.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'escape' }),
    );
    expect(triggerEl).toHaveAttribute('aria-expanded', 'false');

    // ArrowDown opens when closed
    await userEvent.keyboard('{ArrowDown}');
    expect(triggerEl).toHaveAttribute('aria-expanded', 'true');

    // Disabled SplitButton disables both segments; like Figma it dims the
    // content color instead of fading the whole button
    const disabledRoot = screen.getByTestId('split-disabled').element();
    expect(disabledRoot).toHaveAttribute('data-disabled');
    expect(getComputedStyle(disabledRoot).opacity).toBe('1');
    expect(getComputedStyle(disabledRoot).color).toBe(
      resolveColor('var(--destructive-100)'),
    );
    expect(
      screen.getByTestId('split-disabled-action').element(),
    ).toBeDisabled();
    expect(
      screen.getByTestId('split-disabled-trigger').element(),
    ).toBeDisabled();
  });

  test('Badge, Tag, Textarea, Checkbox, Radio, Tabs, and Dialog integrate live states & styles', async () => {
    await render(
      <div className="flex w-[480px] flex-col gap-4 p-4">
        {/* Badge & Tag (pure visual) */}
        <div className="flex items-center gap-2">
          <span data-slot="badge" data-variant="success" data-testid="badge">
            12
          </span>
          <span
            data-slot="badge"
            data-size="sm"
            data-variant="destructive"
            data-testid="badge-dot"
          />
          <div
            data-slot="tag"
            data-color="teal"
            data-variant="tint"
            data-selected="true"
            data-testid="tag-teal"
          >
            <div data-slot="tag-action">
              <div data-slot="tag-label">Beta</div>
            </div>
            <button
              type="button"
              aria-label="Remove Beta"
              data-slot="tag-remove"
              data-testid="tag-remove"
            />
          </div>
        </div>

        {/* Textarea inside Field */}
        <Field name="bio">
          <FieldLabel>Notes</FieldLabel>
          <Textarea
            data-testid="react-textarea"
            defaultValue="Initial notes"
          />
        </Field>

        {/* Checkbox + Indeterminate */}
        <div className="flex items-center gap-3">
          <Checkbox aria-label="Accept terms" data-testid="react-checkbox">
            <CheckboxIndicator data-testid="react-checkbox-ind" />
          </Checkbox>
          <Checkbox
            aria-label="Select all"
            checked="indeterminate"
            data-testid="react-checkbox-mixed"
          >
            <CheckboxIndicator data-testid="react-checkbox-mixed-ind" />
          </Checkbox>
        </div>

        {/* RadioGroup */}
        <RadioGroup
          defaultValue="daily"
          aria-label="Schedule"
          data-testid="react-radio-group"
        >
          <Radio value="daily" aria-label="Daily" data-testid="radio-daily">
            <RadioIndicator data-testid="radio-daily-ind" />
          </Radio>
          <Radio value="weekly" aria-label="Weekly" data-testid="radio-weekly">
            <RadioIndicator />
          </Radio>
        </RadioGroup>

        {/* Tabs with sliding indicator */}
        <Tabs defaultValue="general" data-testid="react-tabs">
          <TabsList data-bordered="" data-testid="react-tabs-list">
            <TabsTab value="general" data-testid="tab-general">
              General
            </TabsTab>
            <TabsTab value="security" data-testid="tab-security">
              Security
            </TabsTab>
            <TabsIndicator data-testid="react-tabs-indicator" />
          </TabsList>
          <TabsPanel value="general" data-testid="panel-general">
            General settings
          </TabsPanel>
          <TabsPanel value="security" data-testid="panel-security">
            Security settings
          </TabsPanel>
        </Tabs>

        {/* Dialog with white header + auto xmark close */}
        <Dialog>
          <DialogTrigger data-slot="button" data-testid="open-dialog">
            Open dialog
          </DialogTrigger>
          <DialogBackdrop data-testid="dialog-backdrop" />
          <DialogContent data-size="small" data-testid="dialog-content">
            <div data-slot="dialog-header" data-testid="dialog-header">
              <div>
                <DialogTitle data-testid="dialog-title">
                  Confirm release
                </DialogTitle>
                <DialogDescription data-testid="dialog-desc">
                  Deploy build to production?
                </DialogDescription>
              </div>
              <DialogClose aria-label="Close" data-testid="dialog-close" />
            </div>
            <div data-slot="dialog-body">Release notes go here.</div>
            <div data-slot="dialog-footer">
              <DialogClose data-slot="button" data-theme="default">
                Cancel
              </DialogClose>
            </div>
          </DialogContent>
        </Dialog>
      </div>,
    );

    // Badge & Tag tokens
    expect(
      getComputedStyle(screen.getByTestId('badge').element()).backgroundColor,
    ).toBe(resolveColor('var(--success-500)'));
    const dot = getComputedStyle(screen.getByTestId('badge-dot').element());
    expect(dot.width).toBe('6px');
    expect(dot.height).toBe('6px');

    const tag = getComputedStyle(screen.getByTestId('tag-teal').element());
    expect(tag.backgroundColor).toBe(resolveColor('var(--tag-teal-tint)'));
    expect(tag.color).toBe(resolveColor('var(--tag-teal-solid)'));
    expect(tag.outlineColor).toBe(resolveColor('var(--primary-500)'));
    expect(
      getComputedStyle(screen.getByTestId('tag-remove').element(), '::after')
        .maskImage,
    ).toContain('data:image/svg+xml');

    // Textarea
    const textarea = getComputedStyle(
      screen.getByTestId('react-textarea').element(),
    );
    expect(textarea.minHeight).toBe('64px');
    expect(textarea.borderTopWidth).toBe('1px');

    // Checkbox click toggles data-checked & mounts check-solid mask
    const cbLocator = screen.getByTestId('react-checkbox');
    const cbEl = cbLocator.element();
    expect(cbEl).not.toHaveAttribute('data-checked');
    await userEvent.click(cbLocator);
    expect(cbEl).toHaveAttribute('data-checked');
    await expect
      .poll(() => getComputedStyle(cbEl).backgroundColor)
      .toBe(resolveColor('var(--primary-500)'));
    expect(
      getComputedStyle(
        screen.getByTestId('react-checkbox-ind').element(),
        '::before',
      ).maskImage,
    ).toContain('data:image/svg+xml');

    // Indeterminate checkbox shows minus-solid mask
    const mixedEl = screen.getByTestId('react-checkbox-mixed').element();
    expect(mixedEl).toHaveAttribute('data-indeterminate');
    expect(
      getComputedStyle(
        screen.getByTestId('react-checkbox-mixed-ind').element(),
        '::before',
      ).maskImage,
    ).toContain('data:image/svg+xml');

    // RadioGroup selection & white center dot
    const radioDaily = screen.getByTestId('radio-daily').element();
    const radioWeeklyLocator = screen.getByTestId('radio-weekly');
    const radioWeekly = radioWeeklyLocator.element();
    expect(radioDaily).toHaveAttribute('data-checked');
    expect(
      getComputedStyle(
        screen.getByTestId('radio-daily-ind').element(),
        '::before',
      ).backgroundColor,
    ).toBe('rgb(255, 255, 255)');
    await userEvent.click(radioWeeklyLocator);
    expect(radioWeekly).toHaveAttribute('data-checked');
    expect(radioDaily).not.toHaveAttribute('data-checked');

    // Tabs switching + sliding indicator tracks active tab width
    const tabGeneral = screen.getByTestId('tab-general').element();
    const tabSecurityLocator = screen.getByTestId('tab-security');
    const tabSecurity = tabSecurityLocator.element();
    expect(tabGeneral).toHaveAttribute('data-selected');
    expect(screen.getByTestId('panel-general').element()).toBeVisible();
    await userEvent.click(tabSecurityLocator);
    expect(tabSecurity).toHaveAttribute('data-selected');
    expect(screen.getByTestId('panel-security').element()).toBeVisible();
    await expect
      .poll(() => getComputedStyle(tabSecurity).color)
      .toBe(resolveColor('var(--primary-500)'));
    const indicatorWidth = Number.parseFloat(
      getComputedStyle(screen.getByTestId('react-tabs-indicator').element())
        .width,
    );
    expect(indicatorWidth).toBeGreaterThan(20);

    // Dialog opens centered with white header (Figma Modal/Header), G/800 title & auto xmark close
    await userEvent.click(screen.getByTestId('open-dialog'));
    const dialogContent = screen.getByTestId('dialog-content').element();
    expect(dialogContent).toBeVisible();
    expect(getComputedStyle(dialogContent).position).toBe('fixed');
    expect(dialogContent.getBoundingClientRect().width).toBeCloseTo(360, 0);
    const dialogHeader = getComputedStyle(
      screen.getByTestId('dialog-header').element(),
    );
    expect(dialogHeader.backgroundImage).toBe('none');
    expect(dialogHeader.borderBottomColor).toBe(
      resolveColor('var(--grayscale-opacity-200)'),
    );
    expect(
      getComputedStyle(screen.getByTestId('dialog-title').element()).color,
    ).toBe(resolveColor('var(--grayscale-opacity-800)'));
    expect(
      getComputedStyle(screen.getByTestId('dialog-close').element(), '::after')
        .maskImage,
    ).toContain('data:image/svg+xml');

    await userEvent.click(screen.getByTestId('dialog-close'));
    await expect.element(screen.getByTestId('dialog-content')).not.toBeInTheDocument();
  });

  test('renders Alert, Separator, Popover, Tooltip, and Menu with real interactions and styles', async () => {
    const onDelete = vi.fn();

    await render(
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '48px' }}>
        <div role="alert" data-slot="alert" data-testid="react-alert">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="10" cy="10" r="8" fill="currentColor" />
          </svg>
          <div data-slot="alert-title" data-testid="react-alert-title">
            System maintenance
          </div>
          <div data-slot="alert-description" data-testid="react-alert-desc">
            Scheduled upgrade starts at 02:00 UTC.
          </div>
          <div data-slot="alert-action" data-testid="react-alert-action">
            <button type="button" data-slot="button" data-variant="ghost">
              Dismiss
            </button>
          </div>
        </div>

        <Separator data-testid="react-sep-h" />
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', height: '24px' }}>
          <span>Left</span>
          <Separator orientation="vertical" data-testid="react-sep-v" />
          <span>Right</span>
        </div>

        <Popover>
          <PopoverTrigger
            data-slot="button"
            data-variant="outline"
            data-testid="react-popover-trigger"
          >
            Open Popover
          </PopoverTrigger>
          <PopoverContent side="bottom" data-testid="react-popover-content">
            <PopoverArrow data-testid="react-popover-arrow" />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
              <PopoverTitle data-testid="react-popover-title">Quick Settings</PopoverTitle>
              <PopoverClose aria-label="Close popover" data-testid="react-popover-close" />
            </div>
            <PopoverDescription data-testid="react-popover-desc">
              Configure notification delivery preferences.
            </PopoverDescription>
          </PopoverContent>
        </Popover>

        <Tooltip delay={0}>
          <TooltipTrigger
            data-slot="button"
            data-variant="outline"
            data-testid="react-tooltip-trigger"
          >
            Hover info
          </TooltipTrigger>
          <TooltipContent side="top" data-testid="react-tooltip-content">
            <TooltipArrow data-testid="react-tooltip-arrow" />
            Copy workspace link
          </TooltipContent>
        </Tooltip>

        <Menu>
          <MenuTrigger
            data-slot="button"
            data-variant="outline"
            data-testid="react-menu-trigger"
          >
            Actions
          </MenuTrigger>
          <MenuContent data-testid="react-menu-content">
            <MenuGroup>
              <MenuGroupLabel data-testid="react-menu-label">View</MenuGroupLabel>
              <MenuCheckboxItem
                value="show-grid"
                defaultChecked={false}
                closeOnSelect={false}
                data-testid="react-menu-check"
              >
                <MenuItemIndicator data-testid="react-menu-check-ind" />
                Show grid
              </MenuCheckboxItem>
            </MenuGroup>
            <MenuSeparator data-testid="react-menu-sep" />
            <MenuRadioGroup defaultValue="compact">
              <MenuRadioItem
                value="compact"
                closeOnSelect={false}
                data-testid="react-menu-radio-compact"
              >
                <MenuItemIndicator data-testid="react-menu-radio-compact-ind" />
                Compact
              </MenuRadioItem>
              <MenuRadioItem
                value="comfortable"
                closeOnSelect={false}
                data-testid="react-menu-radio-comfortable"
              >
                <MenuItemIndicator data-testid="react-menu-radio-comfortable-ind" />
                Comfortable
              </MenuRadioItem>
            </MenuRadioGroup>
            <MenuSeparator />
            <MenuItem
              destructive
              onSelect={onDelete}
              data-testid="react-menu-delete"
            >
              Delete
              <MenuShortcut>⌘⌫</MenuShortcut>
            </MenuItem>
          </MenuContent>
        </Menu>
      </div>,
    );

    // Alert grid layout with leading icon
    const alertEl = screen.getByTestId('react-alert').element();
    expect(getComputedStyle(alertEl).display).toBe('grid');
    expect(getComputedStyle(alertEl).boxShadow).not.toBe('none');
    expect(
      getComputedStyle(screen.getByTestId('react-alert-title').element()).gridColumnStart,
    ).toBe('2');

    // Separator horizontal & vertical dimensions + token color
    const sepH = screen.getByTestId('react-sep-h').element();
    const sepV = screen.getByTestId('react-sep-v').element();
    expect(sepH.getBoundingClientRect().height).toBeCloseTo(1, 0);
    expect(sepV.getBoundingClientRect().width).toBeCloseTo(1, 0);
    expect(sepV.getBoundingClientRect().height).toBeGreaterThanOrEqual(16);
    expect(getComputedStyle(sepH).backgroundColor).toBe(
      resolveColor('var(--grayscale-opacity-200)'),
    );

    // Popover opens, shows shadow + auto xmark close, and closes on close button click
    // The pointer stays where the previous test left it; move it off the
    // tooltip trigger so an open tooltip cannot cover the popover trigger.
    await userEvent.hover(screen.getByTestId('react-alert'));
    await userEvent.click(screen.getByTestId('react-popover-trigger'));
    const popoverContent = screen.getByTestId('react-popover-content').element();
    expect(popoverContent).toBeVisible();
    expect(getComputedStyle(popoverContent).boxShadow).not.toBe('none');
    expect(
      getComputedStyle(screen.getByTestId('react-popover-close').element(), '::after').maskImage,
    ).toContain('data:image/svg+xml');
    await userEvent.click(screen.getByTestId('react-popover-close'));
    await expect.element(screen.getByTestId('react-popover-content')).not.toBeInTheDocument();

    // Tooltip opens on hover with dark surface & light text
    await userEvent.hover(screen.getByTestId('react-tooltip-trigger'));
    await expect.element(screen.getByTestId('react-tooltip-content')).toBeVisible();
    const tooltipContent = screen.getByTestId('react-tooltip-content').element();
    expect(getComputedStyle(tooltipContent).backgroundColor).toBe(
      resolveColor('var(--grayscale-700)'),
    );
    expect(getComputedStyle(tooltipContent).color).toBe(
      resolveColor('var(--background)'),
    );
    await userEvent.unhover(screen.getByTestId('react-tooltip-trigger'));

    // Menu opens, toggles checkbox & radio, styles destructive item, and fires onAction
    await userEvent.click(screen.getByTestId('react-menu-trigger'));
    const menuContent = screen.getByTestId('react-menu-content').element();
    expect(menuContent).toBeVisible();
    expect(getComputedStyle(menuContent).boxShadow).not.toBe('none');

    const checkItem = screen.getByTestId('react-menu-check');
    expect(getComputedStyle(checkItem.element()).paddingLeft).toBe('40px');
    expect(checkItem.element()).not.toHaveAttribute('data-checked');
    await userEvent.click(checkItem);
    expect(checkItem.element()).toHaveAttribute('data-checked');
    expect(
      getComputedStyle(screen.getByTestId('react-menu-check-ind').element(), '::before').maskImage,
    ).toContain('data:image/svg+xml');

    const radioCompact = screen.getByTestId('react-menu-radio-compact').element();
    const radioComfortable = screen.getByTestId('react-menu-radio-comfortable');
    expect(getComputedStyle(radioCompact).paddingLeft).toBe('40px');
    expect(radioCompact).toHaveAttribute('data-checked');
    expect(
      getComputedStyle(screen.getByTestId('react-menu-radio-compact-ind').element(), '::before')
        .backgroundColor,
    ).toBe(resolveColor('var(--primary-500)'));
    await userEvent.click(radioComfortable);
    expect(radioComfortable.element()).toHaveAttribute('data-checked');
    expect(radioCompact).not.toHaveAttribute('data-checked');

    const deleteItem = screen.getByTestId('react-menu-delete');
    expect(getComputedStyle(deleteItem.element()).color).toBe(
      resolveColor('var(--destructive-500)'),
    );
    await userEvent.click(deleteItem);
    expect(onDelete).toHaveBeenCalledTimes(1);
    await expect.element(screen.getByTestId('react-menu-content')).not.toBeInTheDocument();
  });
});
