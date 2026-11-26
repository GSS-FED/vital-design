import { createParts } from '@ui-sdk/react/primitive';
import {
  createSplitButtonController,
  splitButton,
  type SplitButtonActionReason,
  type SplitButtonApi,
  type SplitButtonController,
  type SplitButtonOpenChangeReason,
  type SplitButtonOptions,
  type SplitButtonPrimitive,
  type SplitButtonSize,
  type SplitButtonState,
  type SplitButtonTheme,
} from '@fed/vital-contract/primitives';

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

export {
  createSplitButtonController,
  type SplitButtonActionReason,
  type SplitButtonApi,
  type SplitButtonController,
  type SplitButtonOpenChangeReason,
  type SplitButtonOptions,
  type SplitButtonPrimitive,
  type SplitButtonSize,
  type SplitButtonState,
  type SplitButtonTheme,
};
