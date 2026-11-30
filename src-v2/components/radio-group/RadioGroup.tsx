import { cn } from '@/lib/utils';
import { Radio as BaseRadio } from '@base-ui/react/radio';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';

export type RadioGroupProps = BaseRadioGroup.Props<string>;

function RadioGroup({ className, ...props }: RadioGroupProps) {
  return (
    <BaseRadioGroup
      data-slot="radio-group"
      className={cn('grid w-full gap-4', className)}
      {...props}
    />
  );
}

export type RadioGroupItemProps = BaseRadio.Root.Props<string>;

function RadioGroupItem({
  className,
  ...props
}: RadioGroupItemProps) {
  return (
    <BaseRadio.Root
      data-slot="radio-group-item"
      className={cn(
        'group/radio-group-item relative flex size-4 shrink-0 items-center justify-center rounded-full border border-grayscale-opacity-400 bg-background outline-none transition-colors duration-100',
        'after:absolute after:-inset-x-3 after:-inset-y-2',
        'hover:border-primary-500 hover:shadow-(--shadow-focus-ring-primary)',
        'focus-visible:border-primary-500 focus-visible:shadow-(--shadow-focus-ring-primary)',
        'data-disabled:cursor-not-allowed data-disabled:border-grayscale-opacity-300 data-disabled:bg-grayscale-opacity-200 data-disabled:opacity-50',
        'data-disabled:hover:border-grayscale-opacity-300 data-disabled:hover:shadow-none',
        'aria-invalid:border-destructive-500 aria-invalid:shadow-(--shadow-focus-ring-destructive) aria-invalid:hover:border-destructive-500 aria-invalid:hover:shadow-(--shadow-focus-ring-destructive)',
        'data-checked:border-transparent data-checked:bg-primary-500',
        'data-disabled:data-checked:border-transparent data-disabled:data-checked:bg-primary-500 data-disabled:data-checked:opacity-40',
        className,
      )}
      {...props}
    >
      <BaseRadio.Indicator
        data-slot="radio-group-indicator"
        className="flex size-4 items-center justify-center"
      >
        <span className="size-1.5 rounded-full bg-white" />
      </BaseRadio.Indicator>
    </BaseRadio.Root>
  );
}

export { RadioGroup, RadioGroupItem };
