import { AngleRightIcon } from '@/icons/AngleRightIcon';
import { EllipsisIcon } from '@/icons/EllipsisIcon';
import { type CvaProps, cn } from '@/lib/utils';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { type VariantProps, cva } from 'class-variance-authority';
import {
  Children,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type ReactElement,
  type Ref,
  isValidElement,
} from 'react';

export type BreadcrumbProps = ComponentPropsWithoutRef<'nav'>;

const Breadcrumb = function Breadcrumb({
  children,
  className,
  ref,
  ...props
}: Omit<BreadcrumbProps, 'ref'> & {
  ref?: Ref<ComponentRef<'nav'>>;
}) {
  // `size` is a BreadcrumbList prop; mirror it on the root so the root's
  // `data-size` matches. Reading the direct child keeps this hook-free, so
  // the root still renders in a server component.
  const list = Children.toArray(children).find(
    (child): child is ReactElement<BreadcrumbListProps> =>
      isValidElement(child) && child.type === BreadcrumbList,
  );

  return (
    <nav
      ref={ref}
      aria-label="breadcrumb"
      data-slot="breadcrumb"
      data-size={list?.props.size ?? DEFAULT_SIZE}
      className={className}
      {...props}
    >
      {children}
    </nav>
  );
};

const DEFAULT_SIZE = 'sm';

const breadcrumbListVariants = cva(
  'flex flex-wrap items-center gap-1 break-words font-sans text-grayscale-opacity-500',
  {
    variants: {
      size: {
        sm: 'text-sm leading-5 font-normal',
        lg: 'text-xl leading-8 font-medium [&_[data-slot=breadcrumb-ellipsis]>svg]:size-6 [&_[data-slot=breadcrumb-separator]>svg]:size-6',
      },
    },
    defaultVariants: {
      size: DEFAULT_SIZE,
    },
  },
);

export type BreadcrumbListVariants = VariantProps<
  typeof breadcrumbListVariants
>;

export type BreadcrumbListProps = ComponentPropsWithoutRef<'ol'> &
  CvaProps<BreadcrumbListVariants>;

const BreadcrumbList = function BreadcrumbList({
  className,
  size = DEFAULT_SIZE,
  ref,
  ...props
}: Omit<BreadcrumbListProps, 'ref'> & {
  ref?: Ref<ComponentRef<'ol'>>;
}) {
  return (
    <ol
      ref={ref}
      data-slot="breadcrumb-list"
      data-size={size}
      className={cn(breadcrumbListVariants({ size }), className)}
      {...props}
    />
  );
};

export type BreadcrumbItemProps = ComponentPropsWithoutRef<'li'>;

const BreadcrumbItem = function BreadcrumbItem({
  className,
  ref,
  ...props
}: Omit<BreadcrumbItemProps, 'ref'> & {
  ref?: Ref<ComponentRef<'li'>>;
}) {
  return (
    <li
      ref={ref}
      data-slot="breadcrumb-item"
      className={cn('inline-flex items-center gap-1.5', className)}
      {...props}
    />
  );
};

export type BreadcrumbLinkProps = useRender.ComponentProps<'a'>;

const BreadcrumbLink = function BreadcrumbLink({
  className,
  render,
  ref,
  ...linkProps
}: Omit<BreadcrumbLinkProps, 'ref'> & {
  ref?: Ref<ComponentRef<'a'>>;
}) {
  return useRender({
    ref,
    render,
    defaultTagName: 'a',
    state: { slot: 'breadcrumb-link' },
    props: mergeProps<'a'>(
      {
        className: cn(
          'cursor-pointer rounded-xs text-grayscale-opacity-500 outline-none transition-colors duration-200',
          'hover:text-primary-400',
          'focus-visible:shadow-focus-primary',
          className,
        ),
      },
      linkProps,
    ),
  });
};

export type BreadcrumbPageProps = ComponentPropsWithoutRef<'span'>;

const BreadcrumbPage = function BreadcrumbPage({
  className,
  ref,
  ...props
}: Omit<BreadcrumbPageProps, 'ref'> & {
  ref?: Ref<ComponentRef<'span'>>;
}) {
  return (
    <span
      ref={ref}
      role="link"
      aria-disabled="true"
      aria-current="page"
      data-slot="breadcrumb-page"
      className={cn('text-grayscale-opacity-900', className)}
      {...props}
    />
  );
};

export type BreadcrumbSeparatorProps = ComponentPropsWithoutRef<'li'>;

const BreadcrumbSeparator = function BreadcrumbSeparator({
  className,
  children,
  ref,
  ...props
}: Omit<BreadcrumbSeparatorProps, 'ref'> & {
  ref?: Ref<ComponentRef<'li'>>;
}) {
  return (
    <li
      ref={ref}
      role="presentation"
      aria-hidden="true"
      data-slot="breadcrumb-separator"
      className={cn(
        'inline-flex items-center justify-center text-grayscale-opacity-500 [&>svg]:size-4',
        className,
      )}
      {...props}
    >
      {children ?? <AngleRightIcon />}
    </li>
  );
};

export type BreadcrumbEllipsisProps =
  ComponentPropsWithoutRef<'span'>;

const BreadcrumbEllipsis = function BreadcrumbEllipsis({
  className,
  children,
  ref,
  ...props
}: Omit<BreadcrumbEllipsisProps, 'ref'> & {
  ref?: Ref<ComponentRef<'span'>>;
}) {
  return (
    <span
      ref={ref}
      data-slot="breadcrumb-ellipsis"
      className={cn(
        'inline-flex items-center justify-center text-grayscale-opacity-500 [&>svg]:size-5',
        className,
      )}
      {...props}
    >
      {children ?? <EllipsisIcon />}
      <span className="sr-only">More</span>
    </span>
  );
};

export {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
};
