'use client';

import { AngleDownIcon } from '@/icons/AngleDownIcon';
import { AngleUpIcon } from '@/icons/AngleUpIcon';
import { CheckIcon } from '@/icons/CheckIcon';
import { CheckSolidIcon } from '@/icons/CheckSolidIcon';
import { cn } from '@/lib/utils';
import { Select as BaseSelect } from '@base-ui/react/select';
import type {
  ComponentPropsWithoutRef,
  ComponentRef,
  ReactNode,
  Ref,
} from 'react';
import {
  createContext,
  useCallback,
  useContext,
  useId,
  useLayoutEffect,
  useState,
} from 'react';

export type SelectProps = ComponentPropsWithoutRef<
  typeof BaseSelect.Root
>;

type SelectLabelContextValue = {
  hasFieldLabel: boolean;
  labelId: string | undefined;
  registerFieldLabel: () => () => void;
};

const SelectLabelContext = createContext<SelectLabelContextValue>({
  hasFieldLabel: false,
  labelId: undefined,
  registerFieldLabel: () => () => undefined,
});

const Select = function Select(props: SelectProps) {
  const [labelCount, setLabelCount] = useState(0);
  const generatedRootId = useId();
  const rootId = props.id ?? `select-${generatedRootId}`;
  const registerFieldLabel = useCallback(() => {
    setLabelCount((count) => count + 1);
    return () => setLabelCount((count) => count - 1);
  }, []);

  return (
    <SelectLabelContext.Provider
      value={{
        hasFieldLabel: labelCount > 0,
        labelId: `${rootId}-label`,
        registerFieldLabel,
      }}
    >
      <BaseSelect.Root {...props} id={rootId} />
    </SelectLabelContext.Provider>
  );
} as typeof BaseSelect.Root;

export type SelectGroupProps = ComponentPropsWithoutRef<
  typeof BaseSelect.Group
>;

const SelectGroup = function SelectGroup({
  className,
  ref,
  ...props
}: Omit<SelectGroupProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseSelect.Group>>;
}) {
  return (
    <BaseSelect.Group
      ref={ref}
      data-slot="select-group"
      className={className}
      {...props}
    />
  );
};

export type SelectValueProps = ComponentPropsWithoutRef<
  typeof BaseSelect.Value
>;

const SelectValue = function SelectValue({
  className,
  ref,
  ...props
}: Omit<SelectValueProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseSelect.Value>>;
}) {
  return (
    <BaseSelect.Value
      ref={ref}
      data-slot="select-value"
      className={cn(
        'min-w-0 flex-1 truncate text-left',
        'data-[placeholder]:text-grayscale-opacity-400',
        className,
      )}
      {...props}
    />
  );
};

export type SelectFieldLabelProps = ComponentPropsWithoutRef<
  typeof BaseSelect.Label
> & {
  /** Shows the required dot, like `FieldLabel required`. */
  required?: boolean;
};

/**
 * Visible label for the select. Names the trigger and focuses it on click
 * without opening the popup. Use it instead of `FieldLabel htmlFor`, whose
 * native click would open the popup.
 */
const SelectFieldLabel = function SelectFieldLabel({
  className,
  required,
  ref,
  ...props
}: Omit<SelectFieldLabelProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseSelect.Label>>;
}) {
  const { registerFieldLabel } = useContext(SelectLabelContext);

  useLayoutEffect(() => registerFieldLabel(), [registerFieldLabel]);

  return (
    <BaseSelect.Label
      ref={ref}
      data-slot="select-field-label"
      className={cn(
        'relative flex w-fit items-center gap-2 font-sans text-sm leading-5 font-normal text-grayscale-opacity-800 select-none',
        'data-[required=true]:before:absolute data-[required=true]:before:top-[3px] data-[required=true]:before:-left-2 data-[required=true]:before:size-1 data-[required=true]:before:rounded-full data-[required=true]:before:bg-destructive-500 data-[required=true]:before:content-[""]',
        'group-[[data-disabled]:not([data-disabled=false])]/field:opacity-50',
        className,
      )}
      {...props}
      data-required={required ? 'true' : undefined}
    />
  );
};

export type SelectTriggerProps = ComponentPropsWithoutRef<
  typeof BaseSelect.Trigger
> & {
  placeholder?: ReactNode;
};

const SelectTrigger = function SelectTrigger({
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  children,
  className,
  placeholder = '',
  ref,
  ...props
}: Omit<SelectTriggerProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseSelect.Trigger>>;
}) {
  const { hasFieldLabel, labelId } = useContext(SelectLabelContext);

  return (
    <BaseSelect.Trigger
      ref={ref}
      data-slot="select-trigger"
      aria-label={
        ariaLabel ??
        (ariaLabelledBy || hasFieldLabel
          ? undefined
          : 'Select an option')
      }
      aria-labelledby={
        ariaLabelledBy ?? (hasFieldLabel ? labelId : undefined)
      }
      className={cn(
        'group box-border flex h-8 w-full cursor-pointer items-center justify-between gap-2 rounded border border-grayscale-opacity-300 bg-background py-2 pr-1.5 pl-3 font-sans text-sm leading-5 font-normal text-grayscale-opacity-800 transition-colors duration-200',
        'hover:border-grayscale-opacity-500 focus:border-primary-500 focus:outline-none',
        'disabled:pointer-events-none disabled:bg-grayscale-opacity-200 disabled:text-grayscale-opacity-500',
        'data-[popup-open]:border-primary-500',
        'aria-invalid:border-destructive-500 aria-invalid:hover:border-destructive-500',
        className,
      )}
      {...props}
    >
      {children ?? <SelectValue placeholder={placeholder} />}
      <BaseSelect.Icon
        render={
          <span className="flex h-5 w-5 shrink-0 items-center justify-center text-grayscale-opacity-700">
            <span className="block group-data-[popup-open]:hidden">
              <AngleDownIcon className="size-5" />
            </span>
            <span className="hidden group-data-[popup-open]:block">
              <AngleUpIcon className="size-5" />
            </span>
          </span>
        }
      />
    </BaseSelect.Trigger>
  );
};

export type SelectContentProps = ComponentPropsWithoutRef<
  typeof BaseSelect.Popup
> &
  Pick<
    ComponentPropsWithoutRef<typeof BaseSelect.Positioner>,
    | 'align'
    | 'alignItemWithTrigger'
    | 'alignOffset'
    | 'anchor'
    | 'arrowPadding'
    | 'collisionAvoidance'
    | 'collisionBoundary'
    | 'collisionPadding'
    | 'disableAnchorTracking'
    | 'positionMethod'
    | 'side'
    | 'sideOffset'
    | 'sticky'
  > & {
    listClassName?: SelectListProps['className'];
    listRender?: SelectListProps['render'];
    listWrapper?: (list: ReactNode) => ReactNode;
    /** Custom portal container. Defaults to `document.body`. */
    portalContainer?: ComponentPropsWithoutRef<
      typeof BaseSelect.Portal
    >['container'];
    showScrollButtons?: boolean;
  };

const SelectContent = function SelectContent({
  align = 'start',
  alignItemWithTrigger = false,
  alignOffset,
  anchor,
  arrowPadding,
  children,
  className,
  collisionAvoidance,
  collisionBoundary,
  collisionPadding,
  disableAnchorTracking,
  listClassName,
  listRender,
  listWrapper,
  portalContainer,
  positionMethod,
  showScrollButtons = true,
  side,
  sideOffset = 4,
  sticky,
  ref,
  ...props
}: Omit<SelectContentProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseSelect.Popup>>;
}) {
  return (
    <BaseSelect.Portal container={portalContainer}>
      <BaseSelect.Positioner
        align={align}
        alignItemWithTrigger={alignItemWithTrigger}
        alignOffset={alignOffset}
        anchor={anchor}
        arrowPadding={arrowPadding}
        collisionAvoidance={collisionAvoidance}
        collisionBoundary={collisionBoundary}
        collisionPadding={collisionPadding}
        disableAnchorTracking={disableAnchorTracking}
        positionMethod={positionMethod}
        sticky={sticky}
        side={side}
        sideOffset={sideOffset}
        className="z-9999"
      >
        <BaseSelect.Popup
          ref={ref}
          data-slot="select-content"
          className={cn(
            'box-border max-h-75 w-[var(--anchor-width)] origin-(--transform-origin) overflow-hidden rounded bg-background py-2 font-sans shadow-emphasis duration-100 ease-out data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 data-closed:duration-75 data-closed:ease-in',
            className,
          )}
          {...props}
          data-align-trigger={alignItemWithTrigger}
        >
          {showScrollButtons ? <SelectScrollUpButton /> : null}
          {listWrapper?.(
            <SelectList className={listClassName} render={listRender}>
              {children}
            </SelectList>,
          ) ?? (
            <SelectList className={listClassName} render={listRender}>
              {children}
            </SelectList>
          )}
          {showScrollButtons ? <SelectScrollDownButton /> : null}
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
};

export type SelectListProps = ComponentPropsWithoutRef<
  typeof BaseSelect.List
>;

const SelectList = function SelectList({
  className,
  ref,
  ...props
}: Omit<SelectListProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseSelect.List>>;
}) {
  return (
    <BaseSelect.List
      ref={ref}
      data-slot="select-list"
      className={cn(
        'min-h-0 overflow-auto [&::-webkit-scrollbar]:w-0 [&::-webkit-scrollbar]:bg-transparent',
        className,
      )}
      {...props}
    />
  );
};

export type SelectLabelProps = ComponentPropsWithoutRef<
  typeof BaseSelect.GroupLabel
>;

const SelectLabel = function SelectLabel({
  className,
  ref,
  ...props
}: Omit<SelectLabelProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseSelect.GroupLabel>>;
}) {
  return (
    <BaseSelect.GroupLabel
      ref={ref}
      data-slot="select-label"
      className={cn(
        'px-5 py-1.5 text-xs leading-4 font-medium text-grayscale-opacity-500 not-first-of-type:pt-4',
        className,
      )}
      {...props}
    />
  );
};

export type SelectItemProps = ComponentPropsWithoutRef<
  typeof BaseSelect.Item
>;

const SelectItem = function SelectItem({
  className,
  ref,
  ...props
}: Omit<SelectItemProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseSelect.Item>>;
}) {
  return (
    <BaseSelect.Item
      ref={ref}
      data-slot="select-item"
      className={cn(
        'relative flex cursor-pointer items-center gap-2 px-5 py-1.5 pr-8 text-sm leading-5 font-normal text-grayscale-opacity-800 outline-none select-none',
        'wrap-anywhere transition-colors duration-200',
        'data-[highlighted]:bg-grayscale-opacity-100 data-[active]:bg-grayscale-opacity-200',
        'data-[disabled]:pointer-events-none data-[disabled]:text-grayscale-opacity-500',
        'data-[selected]:[&_[data-slot=select-item-check]]:text-primary-500',
        '[&[data-selected]_[data-slot=select-item-checkbox]]:border-primary-500 [&[data-selected]_[data-slot=select-item-checkbox]]:bg-primary-500',
        className,
      )}
      {...props}
    />
  );
};

export type SelectItemTextProps = ComponentPropsWithoutRef<
  typeof BaseSelect.ItemText
>;

const SelectItemText = function SelectItemText({
  className,
  ref,
  ...props
}: Omit<SelectItemTextProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseSelect.ItemText>>;
}) {
  return (
    <BaseSelect.ItemText
      ref={ref}
      data-slot="select-item-text"
      className={cn('min-w-0 flex-1', className)}
      {...props}
    />
  );
};

export type SelectItemCheckProps = ComponentPropsWithoutRef<
  typeof BaseSelect.ItemIndicator
>;

const SelectItemCheck = function SelectItemCheck({
  children,
  className,
  ref,
  ...props
}: Omit<SelectItemCheckProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseSelect.ItemIndicator>>;
}) {
  return (
    <BaseSelect.ItemIndicator
      ref={ref}
      data-slot="select-item-check"
      className={cn(
        'absolute right-5 grid h-4 w-4 place-content-center text-primary-500',
        className,
      )}
      {...props}
    >
      {children ?? <CheckIcon className="size-4" />}
    </BaseSelect.ItemIndicator>
  );
};

export type SelectItemCheckboxProps =
  ComponentPropsWithoutRef<'span'>;

const SelectItemCheckbox = function SelectItemCheckbox({
  children,
  className,
  ref,
  ...props
}: Omit<SelectItemCheckboxProps, 'ref'> & {
  ref?: Ref<HTMLSpanElement>;
}) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="select-item-checkbox"
      data-testid="select-checkbox"
      className={cn(
        'grid h-4 w-4 shrink-0 place-content-center rounded-xs border border-grayscale-opacity-300 bg-background text-white',
        'transition-colors duration-200',
        className,
      )}
      {...props}
    >
      <BaseSelect.ItemIndicator data-slot="select-item-indicator">
        {children ?? <CheckSolidIcon className="size-4 shrink-0" />}
      </BaseSelect.ItemIndicator>
    </span>
  );
};

export type SelectSeparatorProps = ComponentPropsWithoutRef<
  typeof BaseSelect.Separator
>;

const SelectSeparator = function SelectSeparator({
  className,
  ref,
  ...props
}: Omit<SelectSeparatorProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseSelect.Separator>>;
}) {
  return (
    <BaseSelect.Separator
      ref={ref}
      data-slot="select-separator"
      className={cn(
        'pointer-events-none mx-4 my-2 h-px bg-grayscale-opacity-300',
        className,
      )}
      {...props}
    />
  );
};

export type SelectScrollUpButtonProps = ComponentPropsWithoutRef<
  typeof BaseSelect.ScrollUpArrow
>;

const SelectScrollUpButton = function SelectScrollUpButton({
  className,
  ref,
  ...props
}: Omit<SelectScrollUpButtonProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseSelect.ScrollUpArrow>>;
}) {
  return (
    <BaseSelect.ScrollUpArrow
      ref={ref}
      data-slot="select-scroll-up-button"
      className={cn(
        'top-0 flex w-full cursor-default items-center justify-center bg-background py-1 text-grayscale-opacity-700',
        className,
      )}
      {...props}
    >
      <AngleUpIcon className="size-5" />
    </BaseSelect.ScrollUpArrow>
  );
};

export type SelectScrollDownButtonProps = ComponentPropsWithoutRef<
  typeof BaseSelect.ScrollDownArrow
>;

const SelectScrollDownButton = function SelectScrollDownButton({
  className,
  ref,
  ...props
}: Omit<SelectScrollDownButtonProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseSelect.ScrollDownArrow>>;
}) {
  return (
    <BaseSelect.ScrollDownArrow
      ref={ref}
      data-slot="select-scroll-down-button"
      className={cn(
        'bottom-0 flex w-full cursor-default items-center justify-center bg-background py-1 text-grayscale-opacity-700',
        className,
      )}
      {...props}
    >
      <AngleDownIcon className="size-5" />
    </BaseSelect.ScrollDownArrow>
  );
};

export {
  Select,
  SelectContent,
  SelectFieldLabel,
  SelectGroup,
  SelectItem,
  SelectItemCheck,
  SelectItemCheckbox,
  SelectItemText,
  SelectLabel,
  SelectList,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
