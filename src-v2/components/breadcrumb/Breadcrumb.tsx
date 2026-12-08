'use client';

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
  Fragment,
  type ReactNode,
  type Ref,
  isValidElement,
} from 'react';

type BreadcrumbSize = 'sm' | 'lg';

export type BreadcrumbProps = ComponentPropsWithoutRef<'nav'> & {
  /**
   * Size of the trail, written on the nav. The list's type follows this
   * via `group/breadcrumb`. Set this or `BreadcrumbList`'s `size`, not both.
   */
  size?: BreadcrumbSize;
};

const Breadcrumb = function Breadcrumb({
  children,
  className,
  ref,
  size,
  ...props
}: Omit<BreadcrumbProps, 'ref'> & {
  ref?: Ref<ComponentRef<'nav'>>;
}) {
  // The nav owns `data-size` (that is what CSS selects). A list that is a
  // direct child, or nested only in fragments, can still supply the size.
  // A list inside another component is invisible here, so the attribute is
  // left unset instead of claiming the default.
  const resolved = size ?? findBreadcrumbSize(children);

  return (
    <nav
      ref={ref}
      aria-label="breadcrumb"
      data-slot="breadcrumb"
      className={cn('group/breadcrumb', className)}
      {...props}
      data-size={resolved}
    >
      {children}
    </nav>
  );
};

const DEFAULT_SIZE = 'sm';

const breadcrumbListVariants = cva(
  [
    'flex flex-wrap items-center gap-1 break-words font-sans text-grayscale-opacity-500',
    'text-sm leading-5 font-normal',
    // The nav's data-size wins over a size set on the list.
    'group-data-[size=sm]/breadcrumb:text-sm group-data-[size=sm]/breadcrumb:leading-5 group-data-[size=sm]/breadcrumb:font-normal',
    'group-data-[size=sm]/breadcrumb:[&_[data-slot=breadcrumb-ellipsis]>svg]:size-5 group-data-[size=sm]/breadcrumb:[&_[data-slot=breadcrumb-separator]>svg]:size-4',
    'group-data-[size=lg]/breadcrumb:text-xl group-data-[size=lg]/breadcrumb:leading-8 group-data-[size=lg]/breadcrumb:font-medium',
    'group-data-[size=lg]/breadcrumb:[&_[data-slot=breadcrumb-ellipsis]>svg]:size-6 group-data-[size=lg]/breadcrumb:[&_[data-slot=breadcrumb-separator]>svg]:size-6',
  ],
  {
    variants: {
      size: {
        sm: '',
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
  size,
  ref,
  ...props
}: Omit<BreadcrumbListProps, 'ref'> & {
  ref?: Ref<ComponentRef<'ol'>>;
}) {
  const resolved = size ?? DEFAULT_SIZE;

  return (
    <ol
      ref={ref}
      data-slot="breadcrumb-list"
      className={cn(
        breadcrumbListVariants({ size: resolved }),
        className,
      )}
      {...props}
      data-size={resolved}
    />
  );
};

function findBreadcrumbSize(
  children: ReactNode,
): BreadcrumbSize | undefined {
  for (const child of Children.toArray(children)) {
    if (!isValidElement(child)) continue;
    if (child.type === BreadcrumbList) {
      const { size } = child.props as { size?: BreadcrumbSize };
      return size ?? DEFAULT_SIZE;
    }
    if (child.type === Fragment) {
      const nested = findBreadcrumbSize(
        (child.props as { children?: ReactNode }).children,
      );
      if (nested) return nested;
    }
  }
  return undefined;
}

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
