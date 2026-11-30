import { AngleDownIcon } from '@/icons/AngleDownIcon';
import { AngleUpIcon } from '@/icons/AngleUpIcon';
import { CheckIcon } from '@/icons/CheckIcon';
import { CheckSolidIcon } from '@/icons/CheckSolidIcon';
import { ClearIcon } from '@/icons/ClearIcon';
import { MagnifyingGlassIcon } from '@/icons/MagnifyingGlassIcon';
import { cn } from '@/lib/utils';
import { Combobox as BaseCombobox } from '@base-ui/react/combobox';
import type {
  ComponentPropsWithoutRef,
  ComponentRef,
  ReactElement,
  ReactNode,
  Ref,
} from 'react';
import {
  Chip,
  ChipRemove,
  Chips,
  OverflowChip,
  TagsValue,
} from './ComboboxTagsValue';

export type {
  ComboboxChipProps,
  ComboboxChipRemoveProps,
  ComboboxChipsProps,
  ComboboxOverflowChipProps,
  ComboboxTagsValueProps,
} from './ComboboxTagsValue';

export type ComboboxProps<
  Value = unknown,
  Multiple extends boolean | undefined = false,
> = Omit<
  BaseCombobox.Root.Props<Value, Multiple>,
  'autoHighlight'
> & {
  autoHighlight?: boolean | 'always';
};

const Combobox = BaseCombobox.Root as <
  Value = unknown,
  Multiple extends boolean | undefined = false,
>(
  props: ComboboxProps<Value, Multiple>,
) => ReactElement | null;

export type ComboboxInputGroupProps = ComponentPropsWithoutRef<
  typeof BaseCombobox.InputGroup
>;

const InputGroup = function ComboboxInputGroup({
  className,
  ref,
  ...props
}: Omit<ComboboxInputGroupProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseCombobox.InputGroup>>;
}) {
  return (
    <BaseCombobox.InputGroup
      ref={ref}
      data-slot="combobox-input-group"
      className={cn(
        'group box-border flex min-h-8 w-full cursor-text items-center gap-1 rounded border border-grayscale-opacity-300 bg-background py-1 pr-1.5 pl-3 font-sans text-sm leading-5 font-normal text-grayscale-opacity-800 transition-colors duration-200',
        'hover:border-grayscale-opacity-500 focus-within:border-primary-500 focus-within:outline-none',
        'data-[popup-open]:border-primary-500 data-[disabled]:pointer-events-none data-[disabled]:bg-grayscale-opacity-200 data-[disabled]:text-grayscale-opacity-500',
        'aria-invalid:border-destructive-500 aria-invalid:hover:border-destructive-500',
        className,
      )}
      {...props}
    />
  );
};

export type ComboboxValueProps = ComponentPropsWithoutRef<
  typeof BaseCombobox.Value
>;

const Value = (props: ComboboxValueProps) => {
  return <BaseCombobox.Value {...props} />;
};

export type ComboboxInputProps = ComponentPropsWithoutRef<
  typeof BaseCombobox.Input
>;

const Input = function ComboboxInput({
  className,
  ref,
  ...props
}: Omit<ComboboxInputProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseCombobox.Input>>;
}) {
  return (
    <BaseCombobox.Input
      ref={ref}
      data-slot="combobox-input"
      className={cn(
        'min-w-16 flex-1 bg-transparent font-sans text-sm leading-5 text-grayscale-opacity-800 outline-none placeholder:text-grayscale-opacity-400',
        'data-[disabled]:cursor-not-allowed data-[disabled]:text-grayscale-opacity-500',
        className,
      )}
      {...props}
    />
  );
};

export type ComboboxTriggerProps = ComponentPropsWithoutRef<
  typeof BaseCombobox.Trigger
>;

const Trigger = function ComboboxTrigger({
  children,
  className,
  ref,
  ...props
}: Omit<ComboboxTriggerProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseCombobox.Trigger>>;
}) {
  return (
    <BaseCombobox.Trigger
      ref={ref}
      data-slot="combobox-trigger"
      className={cn(
        'group box-border flex h-8 w-full cursor-pointer items-center justify-between gap-2 rounded border border-grayscale-opacity-300 bg-background py-2 pr-1.5 pl-3 font-sans text-sm leading-5 font-normal text-grayscale-opacity-800 transition-colors duration-200',
        'hover:border-grayscale-opacity-500 focus:border-primary-500 focus:outline-none',
        'data-[placeholder]:text-grayscale-opacity-400 data-[popup-open]:border-primary-500',
        'data-[disabled]:pointer-events-none data-[disabled]:bg-grayscale-opacity-200 data-[disabled]:text-grayscale-opacity-500',
        className,
      )}
      {...props}
    >
      {children}
      <span className="flex h-5 w-5 shrink-0 items-center justify-center text-grayscale-opacity-700">
        <span className="block group-data-[popup-open]:hidden">
          <AngleDownIcon className="size-5" />
        </span>
        <span className="hidden group-data-[popup-open]:block">
          <AngleUpIcon className="size-5" />
        </span>
      </span>
    </BaseCombobox.Trigger>
  );
};

export type ComboboxClearProps = ComponentPropsWithoutRef<
  typeof BaseCombobox.Clear
>;

const Clear = function ComboboxClear({
  children,
  className,
  ref,
  ...props
}: Omit<ComboboxClearProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseCombobox.Clear>>;
}) {
  return (
    <BaseCombobox.Clear
      ref={ref}
      data-slot="combobox-clear"
      className={cn(
        'grid h-5 w-5 shrink-0 cursor-pointer place-content-center text-grayscale-opacity-900 outline-none',
        'hover:[&_svg>path]:fill-grayscale-opacity-700 hover:[&_svg>path]:transition-colors hover:[&_svg>path]:duration-200',
        'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
        className,
      )}
      {...props}
    >
      {children ?? <ClearIcon className="size-5" />}
    </BaseCombobox.Clear>
  );
};

export type ComboboxContentProps = Omit<
  ComponentPropsWithoutRef<typeof BaseCombobox.Popup>,
  'children'
> &
  Pick<
    ComponentPropsWithoutRef<typeof BaseCombobox.Positioner>,
    | 'align'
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
  > &
  Pick<
    ComponentPropsWithoutRef<typeof BaseCombobox.Portal>,
    'keepMounted'
  > & {
    children?:
      | ReactNode
      | ComponentPropsWithoutRef<
          typeof BaseCombobox.List
        >['children'];
    emptyText?: ReactNode;
    listClassName?: string;
    /** Custom portal container. Defaults to `document.body`. */
    portalContainer?: ComponentPropsWithoutRef<
      typeof BaseCombobox.Portal
    >['container'];
  };

const Content = function ComboboxContent({
  align = 'start',
  alignOffset,
  anchor,
  arrowPadding,
  children,
  className,
  collisionAvoidance,
  collisionBoundary,
  collisionPadding,
  disableAnchorTracking,
  emptyText,
  keepMounted,
  listClassName,
  portalContainer,
  positionMethod,
  side,
  sideOffset = 4,
  sticky,
  ref,
  ...props
}: Omit<ComboboxContentProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseCombobox.Popup>>;
}) {
  return (
    <BaseCombobox.Portal
      container={portalContainer}
      keepMounted={keepMounted}
    >
      <BaseCombobox.Positioner
        align={align}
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
        <BaseCombobox.Popup
          ref={ref}
          data-slot="combobox-content"
          className={cn(
            'box-border flex max-h-75 w-[var(--anchor-width)] min-w-36 origin-(--transform-origin) flex-col overflow-hidden rounded bg-background py-2 font-sans shadow-emphasis duration-100 ease-out data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 data-closed:duration-75 data-closed:ease-in',
            className,
          )}
          {...props}
        >
          {typeof children === 'function' ? (
            <BaseCombobox.List
              data-slot="combobox-list"
              className={cn(
                'min-h-0 overflow-auto',
                '[&::-webkit-scrollbar]:w-0 [&::-webkit-scrollbar]:bg-transparent',
                listClassName,
              )}
            >
              {children}
            </BaseCombobox.List>
          ) : (
            children
          )}
          {emptyText ? <Empty>{emptyText}</Empty> : null}
        </BaseCombobox.Popup>
      </BaseCombobox.Positioner>
    </BaseCombobox.Portal>
  );
};

export type ComboboxHeaderProps = ComponentPropsWithoutRef<'div'>;

const Header = function ComboboxHeader({
  className,
  ref,
  ...props
}: Omit<ComboboxHeaderProps, 'ref'> & { ref?: Ref<HTMLDivElement> }) {
  return (
    <div
      ref={ref}
      data-slot="combobox-header"
      className={className}
      {...props}
    />
  );
};

export type ComboboxListProps = ComponentPropsWithoutRef<
  typeof BaseCombobox.List
>;

const List = function ComboboxList({
  className,
  onScroll,
  ref,
  ...props
}: Omit<ComboboxListProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseCombobox.List>>;
}) {
  return (
    <BaseCombobox.List
      ref={ref}
      data-slot="combobox-list"
      onScroll={onScroll}
      className={cn(
        'min-h-0 overflow-auto',
        '[&::-webkit-scrollbar]:w-0 [&::-webkit-scrollbar]:bg-transparent',
        className,
      )}
      {...props}
    />
  );
};

export type ComboboxSearchBarProps = ComboboxInputProps & {
  inputClassName?: string;
};

const SearchBar = function ComboboxSearchBar({
  className,
  inputClassName,
  ref,
  ...props
}: Omit<ComboboxSearchBarProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseCombobox.Input>>;
}) {
  return (
    <div className={cn('px-4 py-2', className)}>
      <div
        data-slot="combobox-search-bar"
        className={cn(
          'group box-border flex min-h-8 w-full items-center gap-2 rounded-[20px] border border-grayscale-opacity-300 bg-background py-1.5 pr-4 pl-2 font-sans text-grayscale-opacity-500 transition-colors duration-200',
          'hover:border-grayscale-opacity-500 focus-within:border-primary-500',
          'data-[disabled]:border-grayscale-opacity-300 data-[disabled]:bg-grayscale-opacity-200 data-[disabled]:text-grayscale-opacity-500',
        )}
      >
        <span className="flex shrink-0 items-center [&_svg]:fill-grayscale-opacity-500 group-focus-within:[&_svg]:fill-primary-500">
          <MagnifyingGlassIcon className="size-4.5" />
        </span>
        <BaseCombobox.Input
          ref={ref}
          data-slot="combobox-search-input"
          className={cn(
            'order-1 min-w-0 flex-1 appearance-none border-none bg-transparent p-0',
            'font-sans text-sm leading-5 font-normal text-grayscale-opacity-800',
            'outline-none placeholder:text-grayscale-opacity-400',
            'data-[disabled]:cursor-not-allowed data-[disabled]:text-grayscale-opacity-500',
            inputClassName,
          )}
          {...props}
        />
      </div>
    </div>
  );
};

export type ComboboxItemProps = ComponentPropsWithoutRef<
  typeof BaseCombobox.Item
>;

const Item = function ComboboxItem({
  className,
  ref,
  ...props
}: Omit<ComboboxItemProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseCombobox.Item>>;
}) {
  return (
    <BaseCombobox.Item
      ref={ref}
      data-slot="combobox-item"
      className={cn(
        'relative flex cursor-pointer items-center gap-2 px-5 py-1.5 pr-8 text-sm leading-5 font-normal text-grayscale-opacity-800 outline-none select-none',
        'wrap-anywhere transition-colors duration-200',
        'data-[highlighted]:bg-grayscale-opacity-100 data-[active]:bg-grayscale-opacity-200',
        'data-[disabled]:pointer-events-none data-[disabled]:text-grayscale-opacity-500',
        'data-[selected]:[&_[data-slot=combobox-item-check]]:text-primary-500',
        '[&[data-selected]_[data-slot=combobox-item-checkbox]]:border-primary-500 [&[data-selected]_[data-slot=combobox-item-checkbox]]:bg-primary-500',
        className,
      )}
      {...props}
    />
  );
};

export type ComboboxItemTextProps = ComponentPropsWithoutRef<'span'>;

const ItemText = function ComboboxItemText({
  className,
  ref,
  ...props
}: Omit<ComboboxItemTextProps, 'ref'> & {
  ref?: Ref<HTMLSpanElement>;
}) {
  return (
    <span
      ref={ref}
      data-slot="combobox-item-text"
      className={cn('min-w-0 flex-1', className)}
      {...props}
    />
  );
};

export type ComboboxItemCheckProps = ComponentPropsWithoutRef<
  typeof BaseCombobox.ItemIndicator
>;

const ItemCheck = function ComboboxItemCheck({
  children,
  className,
  ref,
  ...props
}: Omit<ComboboxItemCheckProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseCombobox.ItemIndicator>>;
}) {
  return (
    <BaseCombobox.ItemIndicator
      ref={ref}
      data-slot="combobox-item-check"
      className={cn(
        'absolute right-5 grid h-4 w-4 place-content-center text-primary-500',
        className,
      )}
      {...props}
    >
      {children ?? <CheckIcon className="size-4" />}
    </BaseCombobox.ItemIndicator>
  );
};

export type ComboboxItemCheckboxProps =
  ComponentPropsWithoutRef<'span'>;

const ItemCheckbox = function ComboboxItemCheckbox({
  children,
  className,
  ref,
  ...props
}: Omit<ComboboxItemCheckboxProps, 'ref'> & {
  ref?: Ref<HTMLSpanElement>;
}) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="combobox-item-checkbox"
      className={cn(
        'grid h-4 w-4 shrink-0 place-content-center rounded-xs border border-grayscale-opacity-300 bg-background text-white',
        'transition-colors duration-200',
        className,
      )}
      {...props}
    >
      <BaseCombobox.ItemIndicator data-slot="combobox-item-indicator">
        {children ?? <CheckSolidIcon className="size-4 shrink-0" />}
      </BaseCombobox.ItemIndicator>
    </span>
  );
};

export type ComboboxGroupProps = ComponentPropsWithoutRef<
  typeof BaseCombobox.Group
>;

const Group = function ComboboxGroup({
  className,
  ref,
  ...props
}: Omit<ComboboxGroupProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseCombobox.Group>>;
}) {
  return (
    <BaseCombobox.Group
      ref={ref}
      data-slot="combobox-group"
      className={className}
      {...props}
    />
  );
};

export type ComboboxLabelProps = ComponentPropsWithoutRef<
  typeof BaseCombobox.GroupLabel
>;

const Label = function ComboboxLabel({
  className,
  ref,
  ...props
}: Omit<ComboboxLabelProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseCombobox.GroupLabel>>;
}) {
  return (
    <BaseCombobox.GroupLabel
      ref={ref}
      data-slot="combobox-label"
      className={cn(
        'px-5 py-1.5 text-xs leading-4 font-medium text-grayscale-opacity-500 not-first-of-type:pt-4',
        className,
      )}
      {...props}
    />
  );
};

export type ComboboxSeparatorProps = ComponentPropsWithoutRef<
  typeof BaseCombobox.Separator
>;

const Separator = function ComboboxSeparator({
  className,
  ref,
  ...props
}: Omit<ComboboxSeparatorProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseCombobox.Separator>>;
}) {
  return (
    <BaseCombobox.Separator
      ref={ref}
      data-slot="combobox-separator"
      className={cn(
        'mx-4 my-2 h-px bg-grayscale-opacity-300',
        className,
      )}
      {...props}
    />
  );
};

export type ComboboxEmptyProps = ComponentPropsWithoutRef<
  typeof BaseCombobox.Empty
>;

const Empty = function ComboboxEmpty({
  children,
  className,
  ref,
  ...props
}: Omit<ComboboxEmptyProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseCombobox.Empty>>;
}) {
  return (
    <BaseCombobox.Empty
      ref={ref}
      data-slot="combobox-empty"
      className={cn(
        'text-[13px] text-grayscale-opacity-600',
        className,
      )}
      {...props}
    >
      <span className="flex items-center justify-center px-4 py-6">
        {children}
      </span>
    </BaseCombobox.Empty>
  );
};

export {
  Combobox,
  Chip as ComboboxChip,
  ChipRemove as ComboboxChipRemove,
  Chips as ComboboxChips,
  Clear as ComboboxClear,
  Content as ComboboxContent,
  Empty as ComboboxEmpty,
  Group as ComboboxGroup,
  Header as ComboboxHeader,
  Input as ComboboxInput,
  InputGroup as ComboboxInputGroup,
  Item as ComboboxItem,
  ItemCheck as ComboboxItemCheck,
  ItemCheckbox as ComboboxItemCheckbox,
  ItemText as ComboboxItemText,
  Label as ComboboxLabel,
  List as ComboboxList,
  OverflowChip as ComboboxOverflowChip,
  Separator as ComboboxSeparator,
  SearchBar as ComboboxSearchBar,
  TagsValue as ComboboxTagsValue,
  Trigger as ComboboxTrigger,
  Value as ComboboxValue,
};
