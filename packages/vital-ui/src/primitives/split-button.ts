import {
  type ChangeDetails,
  type ChangeOptions,
  type PrimitiveOptions,
  createChange,
  createController,
  definePrimitive,
  dispatch,
  openAttrs,
} from '@ui-sdk/core';

export type SplitButtonSize = 'md' | 'lg';

export type SplitButtonTheme =
  | 'default'
  | 'primary'
  | 'success'
  | 'info'
  | 'warning'
  | 'alarm'
  | 'dangerous';

export type SplitButtonOpenChangeReason =
  | 'trigger-press'
  | 'escape'
  | 'imperative';

export type SplitButtonActionReason = 'action-press' | 'imperative';

export type SplitButtonState = {
  open: boolean;
  disabled: boolean;
  focusableWhenDisabled: boolean;
  size: SplitButtonSize;
  theme: SplitButtonTheme;
  splitLabel?: string;
};

export type SplitButtonApi = {
  isOpen: () => boolean;
  setOpen: (
    open: boolean,
    details?: ChangeOptions<SplitButtonOpenChangeReason>,
  ) => boolean;
  open: (
    details?: ChangeOptions<SplitButtonOpenChangeReason>,
  ) => boolean;
  close: (
    details?: ChangeOptions<SplitButtonOpenChangeReason>,
  ) => boolean;
  toggle: (
    details?: ChangeOptions<SplitButtonOpenChangeReason>,
  ) => boolean;
  triggerAction: (
    details?: ChangeOptions<SplitButtonActionReason>,
  ) => boolean;
  focusAction: () => void;
  focusTrigger: () => void;
};

export type SplitButtonController = SplitButtonApi;

export type SplitButtonOptions = PrimitiveOptions & {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (
    open: boolean,
    details: ChangeDetails<SplitButtonOpenChangeReason>,
  ) => void;
  onAction?: (
    value: undefined,
    details: ChangeDetails<SplitButtonActionReason>,
  ) => void;
  disabled?: boolean;
  focusableWhenDisabled?: boolean;
  size?: SplitButtonSize;
  theme?: SplitButtonTheme;
  splitLabel?: string;
  controller?: SplitButtonController;
};

export function createSplitButtonController(): SplitButtonController {
  return createController<SplitButtonApi>();
}

function disabledButtonAttrs(state: SplitButtonState) {
  if (!state.disabled) {
    return {
      disabled: undefined,
      'aria-disabled': undefined,
      'data-disabled': undefined,
    };
  }
  return {
    disabled: state.focusableWhenDisabled ? undefined : '',
    'aria-disabled': state.focusableWhenDisabled ? 'true' : undefined,
    'data-disabled': '',
  };
}

/**
 * Vittal Design SplitButton primitive built on `@ui-sdk/core`.
 *
 * Emits `data-slot="split-button"` (root), `split-button-action`,
 * `split-button-separator`, and `split-button-trigger`, sharing one state
 * machine across React (`@ui-sdk/react/primitive`) and Web Components
 * (`@ui-sdk/web`).
 */
export const splitButton = definePrimitive({
  name: 'split-button',
  options: {
    open: 'boolean',
    defaultOpen: 'boolean',
    onOpenChange: 'callback',
    onAction: 'callback',
    disabled: 'boolean',
    focusableWhenDisabled: 'boolean',
    size: 'string',
    theme: 'string',
    splitLabel: 'string',
    controller: 'value',
  },
  state: (options: SplitButtonOptions): SplitButtonState => ({
    open: options.open ?? options.defaultOpen ?? false,
    disabled: options.disabled ?? false,
    focusableWhenDisabled: options.focusableWhenDisabled ?? false,
    size: options.size ?? 'md',
    theme: options.theme ?? 'default',
    splitLabel: options.splitLabel,
  }),
  sync: (options) => ({
    ...(options.open === undefined ? {} : { open: options.open }),
    disabled: options.disabled ?? false,
    focusableWhenDisabled: options.focusableWhenDisabled ?? false,
    size: options.size ?? 'md',
    theme: options.theme ?? 'default',
    splitLabel: options.splitLabel,
  }),
  api(context): SplitButtonApi {
    const { store } = context;
    const change = createChange(context);

    function setOpen(
      next: boolean,
      {
        reason = 'imperative',
        event,
      }: ChangeOptions<SplitButtonOpenChangeReason> = {},
    ): boolean {
      const state = store.get();
      if (state.disabled || state.open === next) {
        return false;
      }
      return change('open', next, { reason, event });
    }

    function triggerAction({
      reason = 'imperative',
      event,
    }: ChangeOptions<SplitButtonActionReason> = {}): boolean {
      if (store.get().disabled) {
        return false;
      }
      return !dispatch(context, 'onAction', undefined, {
        reason,
        event,
      });
    }

    return {
      isOpen: () => store.get().open,
      setOpen,
      open: (details) => setOpen(true, details),
      close: (details) => setOpen(false, details),
      toggle: (details) => setOpen(!store.get().open, details),
      triggerAction,
      focusAction: () => context.element('action')?.focus(),
      focusTrigger: () => context.element('trigger')?.focus(),
    };
  },
  slots: (slot) => ({
    root: slot({
      state: (state) => state,
      attrs: (state) => ({
        role: 'group',
        'data-size': state.size,
        'data-theme': state.theme,
        'data-disabled': state.disabled ? '' : undefined,
        ...openAttrs(state.open),
      }),
    }),
    action: slot({
      state: (state) => state,
      attrs: (state, { id }) => ({
        id: `${id}-action`,
        type: 'button',
        ...disabledButtonAttrs(state),
      }),
      press({ api, store }, event) {
        if (store.get().disabled) {
          event?.preventDefault();
          return;
        }
        api.triggerAction({ reason: 'action-press', event });
      },
    }),
    separator: slot({
      state: (state) => state,
      attrs: () => ({
        'aria-hidden': 'true',
      }),
    }),
    trigger: slot({
      state: (state) => state,
      attrs: (state, { id }) => ({
        id: `${id}-trigger`,
        type: 'button',
        'aria-haspopup': 'menu',
        'aria-expanded': String(state.open),
        'aria-label':
          state.splitLabel ??
          (state.open ? 'Collapse options' : 'Expand options'),
        ...openAttrs(state.open),
        ...disabledButtonAttrs(state),
      }),
      press({ api, store }, event) {
        if (store.get().disabled) {
          event?.preventDefault();
          return;
        }
        api.toggle({ reason: 'trigger-press', event });
      },
      on: {
        keydown(event, { api, store }) {
          if (store.get().disabled) {
            return;
          }
          if (event.key === 'ArrowDown' && !store.get().open) {
            event.preventDefault();
            api.open({ reason: 'trigger-press', event });
          } else if (event.key === 'Escape' && store.get().open) {
            event.preventDefault();
            api.close({ reason: 'escape', event });
          }
        },
      },
    }),
  }),
  agent: {
    actions: ['setOpen', 'triggerAction'],
    reveals: true,
  },
});

export type SplitButtonPrimitive = typeof splitButton;
