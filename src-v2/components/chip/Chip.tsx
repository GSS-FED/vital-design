import { type CvaProps, cn } from '@/lib/utils';
import { type VariantProps, cva } from 'class-variance-authority';
import type { ComponentProps, ReactNode } from 'react';

const chipVariants = cva(
  // Base classes
  [
    'relative inline-flex gap-1 whitespace-nowrap text-sm leading-[18px]',
    'py-1.5 px-4 rounded-full cursor-pointer',
    'font-sans box-border',
    'transition-colors duration-100',
    'before:content-[""] before:absolute before:inset-0',
    'before:rounded-[inherit] before:transition-colors before:duration-100',
  ],
  {
    variants: {
      selected: {
        true: [
          'text-primary-500 bg-primary-100',
          'hover:before:bg-primary-500/20',
        ],
        false: [
          'text-grayscale-opacity-800 bg-grayscale-opacity-200',
          'hover:before:bg-grayscale-opacity-800/20',
        ],
      },
    },
    defaultVariants: {
      selected: false,
    },
  },
);

export type ChipVariants = VariantProps<typeof chipVariants>;

export type ChipProps = Omit<
  ComponentProps<'button'>,
  'children' | 'onChange'
> & {
  children: ReactNode;
  onChange?: (selected: boolean) => void;
  icon?: ReactNode;
} & CvaProps<ChipVariants> & {
    selected: NonNullable<ChipVariants['selected']>;
  };

export function Chip(props: ChipProps) {
  const {
    children,
    selected,
    onChange,
    onClick,
    icon,
    className,
    ...rest
  } = props;

  return (
    <button
      type="button"
      {...rest}
      data-slot="chip"
      aria-pressed={selected}
      onClick={(event) => {
        onClick?.(event);
        onChange?.(!selected);
      }}
      data-state={selected ? 'selected' : 'unselected'}
      data-selected={selected ? '' : undefined}
      className={cn(
        chipVariants({ selected }),
        '[&:has(>[data-slot=chip-icon])]:pl-3',
        className,
      )}
    >
      {icon && (
        <span data-slot="chip-icon" className="flex items-center">
          {icon}
        </span>
      )}
      <span data-slot="chip-label" className="flex items-center">
        {children}
      </span>
    </button>
  );
}
