'use client';

import { Separator } from '@/components/separator/Separator';
import { type CvaProps, cn } from '@/lib/utils';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { type VariantProps, cva } from 'class-variance-authority';
import { createContext, useContext } from 'react';
import type {
  ComponentPropsWithoutRef,
  ComponentRef,
  Ref,
} from 'react';

const buttonGroupVariants = cva(
  [
    'inline-flex w-fit items-stretch font-sans box-border',
    'has-[>[data-slot=button-group]]:gap-2',
    '[&>*]:focus-visible:relative [&>*]:focus-visible:z-10',
    '[&>input]:flex-1',
  ],
  {
    // While a popup is open, Base UI puts hidden focus guards
    // ([data-base-ui-focus-guard]) and a portal owner (span[aria-owns]) next
    // to its trigger. They are not group items, so first/last is counted
    // without them (`:nth-child(1 of …)`). Items next to a nested group keep
    // their corners.
    variants: {
      orientation: {
        horizontal:
          '[&>:not([data-slot=button-group],[data-base-ui-focus-guard],span[aria-owns]):not(:nth-child(1_of_:not([data-base-ui-focus-guard],span[aria-owns]))):not([data-slot=button-group]+*)]:rounded-l-none [&>:not([data-slot=button-group],[data-base-ui-focus-guard],span[aria-owns]):not(:nth-child(1_of_:not([data-base-ui-focus-guard],span[aria-owns]))):not([data-slot=button-group]+*)]:border-l-0 [&>:not([data-slot=button-group],[data-base-ui-focus-guard],span[aria-owns]):not(:nth-last-child(1_of_:not([data-base-ui-focus-guard],span[aria-owns]))):not(:has(+[data-slot=button-group]))]:rounded-r-none',
        vertical:
          'flex-col [&>:not([data-slot=button-group],[data-base-ui-focus-guard],span[aria-owns]):not(:nth-child(1_of_:not([data-base-ui-focus-guard],span[aria-owns]))):not([data-slot=button-group]+*)]:rounded-t-none [&>:not([data-slot=button-group],[data-base-ui-focus-guard],span[aria-owns]):not(:nth-child(1_of_:not([data-base-ui-focus-guard],span[aria-owns]))):not([data-slot=button-group]+*)]:border-t-0 [&>:not([data-slot=button-group],[data-base-ui-focus-guard],span[aria-owns]):not(:nth-last-child(1_of_:not([data-base-ui-focus-guard],span[aria-owns]))):not(:has(+[data-slot=button-group]))]:rounded-b-none',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  },
);

export type ButtonGroupVariants = VariantProps<
  typeof buttonGroupVariants
>;

export type ButtonGroupProps = ComponentPropsWithoutRef<'div'> &
  CvaProps<ButtonGroupVariants>;

const ButtonGroupContext = createContext<{
  orientation: NonNullable<ButtonGroupVariants['orientation']>;
} | null>(null);

const ButtonGroup = function ButtonGroup({
  ref,
  ...props
}: Omit<ButtonGroupProps, 'ref'> & {
  ref?: Ref<ComponentRef<'div'>>;
}) {
  const {
    className,
    orientation = 'horizontal',
    role = 'group',
    ...groupProps
  } = props;

  return (
    <ButtonGroupContext.Provider value={{ orientation }}>
      <div
        ref={ref}
        role={role}
        data-slot="button-group"
        className={cn(
          buttonGroupVariants({ orientation }),
          className,
        )}
        {...groupProps}
        data-orientation={orientation}
      />
    </ButtonGroupContext.Provider>
  );
};

export type ButtonGroupSeparatorProps = ComponentPropsWithoutRef<
  typeof Separator
>;

const ButtonGroupSeparator = function ButtonGroupSeparator({
  ref,
  ...props
}: Omit<ButtonGroupSeparatorProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof Separator>>;
}) {
  const {
    className,
    orientation: orientationProp,
    role = 'separator',
    ...separatorProps
  } = props;
  const context = useContext(ButtonGroupContext);
  const orientation =
    orientationProp ??
    (context?.orientation === 'vertical' ? 'horizontal' : 'vertical');

  return (
    <Separator
      ref={ref}
      role={role}
      orientation={orientation}
      data-slot="button-group-separator"
      className={cn(
        orientation === 'horizontal'
          ? 'h-px w-auto self-stretch'
          : 'h-auto min-h-0 w-px self-stretch',
        'relative shrink-0 self-stretch bg-grayscale-opacity-300',
        className,
      )}
      {...separatorProps}
    />
  );
};

export type ButtonGroupTextProps = useRender.ComponentProps<'span'>;

const ButtonGroupText = function ButtonGroupText({
  ref,
  ...props
}: Omit<ButtonGroupTextProps, 'ref'> & {
  ref?: Ref<ComponentRef<'span'>>;
}) {
  const { className, render, ...textProps } = props;

  return useRender({
    ref,
    render,
    defaultTagName: 'span',
    state: {
      slot: 'button-group-text',
    },
    props: mergeProps<'span'>(
      {
        className: cn(
          'flex items-center gap-2 border border-grayscale-opacity-300 bg-grayscale-opacity-100 px-4 text-sm font-medium leading-5 text-grayscale-opacity-700',
          className,
        ),
      },
      textProps,
    ),
  });
};

export { ButtonGroup, ButtonGroupSeparator, ButtonGroupText };
