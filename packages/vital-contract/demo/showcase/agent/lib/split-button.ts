import { splitButton } from '@fed/vital-contract/primitives';
import { createParts } from '@ui-sdk/svelte/primitive';

const parts = createParts(splitButton, {
  root: 'div',
  action: 'button',
  separator: 'span',
  trigger: 'button',
});

export const SplitButton = parts.Root; // props: theme, size, disabled, onAction, onOpenChange
export const SplitButtonAction = parts.Action;
export const SplitButtonSeparator = parts.Separator;
export const SplitButtonTrigger = parts.Trigger; // give it an aria-label
