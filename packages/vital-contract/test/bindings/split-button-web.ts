import { createParts, wrappedButton } from '@ui-sdk/web';
import {
  createSplitButtonController,
  splitButton,
  type SplitButtonApi,
  type SplitButtonController,
} from '@fed/vital-contract/primitives';

export function defineSplitButtonElements() {
  return createParts(splitButton, {
    root: {
      tag: 'vd-split-button',
      state: {
        open: {
          get: (api) => api.isOpen(),
          set: (api, open) => api.setOpen(Boolean(open)),
        },
      },
      api: [
        'isOpen',
        'setOpen',
        'open',
        'close',
        'toggle',
        'triggerAction',
        'focusAction',
        'focusTrigger',
      ],
    },
    action: {
      tag: 'vd-split-button-action',
      display: 'contents',
      target: wrappedButton,
    },
    separator: {
      tag: 'vd-split-button-separator',
      display: 'block',
    },
    trigger: {
      tag: 'vd-split-button-trigger',
      display: 'contents',
      target: wrappedButton,
    },
  });
}

defineSplitButtonElements();

export {
  createSplitButtonController,
  type SplitButtonApi,
  type SplitButtonController,
};
