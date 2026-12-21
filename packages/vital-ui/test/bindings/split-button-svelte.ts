// How a Svelte consumer binds Vittal Design's own primitive: the contract ships
// the primitive and the styles; the framework binding comes from @ui-sdk.
import { splitButton } from '@fed/vital-ui/primitives';
import { createParts } from '@ui-sdk/svelte/primitive';

const parts = createParts(splitButton, {
  root: 'div',
  action: 'button',
  separator: 'span',
  trigger: 'button',
});

export const SplitButton = parts.Root;
export const SplitButtonAction = parts.Action;
export const SplitButtonSeparator = parts.Separator;
export const SplitButtonTrigger = parts.Trigger;
