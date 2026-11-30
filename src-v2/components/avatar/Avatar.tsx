import { BanIcon } from '@/icons/BanIcon';
import { UserIcon } from '@/icons/UserIcon';
import { type CvaProps, cn } from '@/lib/utils';
import { Avatar as BaseAvatar } from '@base-ui/react/avatar';
import { type VariantProps, cva } from 'class-variance-authority';
import type {
  ComponentPropsWithoutRef,
  ComponentRef,
  ReactNode,
  Ref,
} from 'react';

const avatarVariants = cva(
  [
    'relative inline-flex items-center justify-center',
    'aspect-square rounded-full overflow-hidden',
    'font-sans box-border p-0 align-middle',
    '[&_img]:w-full [&_img]:h-full [&_img]:object-cover',
  ],
  {
    variants: {
      size: {
        '2xs':
          'w-5 text-[10px] [&_[data-slot=avatar-placeholder-icon]]:size-3.5',
        xs: 'w-6 text-xs [&_[data-slot=avatar-placeholder-icon]]:size-4',
        sm: 'w-8 text-base [&_[data-slot=avatar-placeholder-icon]]:size-5',
        md: 'w-10 text-xl [&_[data-slot=avatar-placeholder-icon]]:size-6',
        lg: 'w-12 text-2xl [&_[data-slot=avatar-placeholder-icon]]:size-7',
        xl: 'w-[60px] text-[32px] [&_[data-slot=avatar-placeholder-icon]]:size-[38px]',
      },
      color: {
        default: 'bg-grayscale-opacity-100',
        tiffany: 'bg-avatar-tiffany-bg',
        green: 'bg-avatar-green-bg',
        orange: 'bg-avatar-orange-bg',
        pink: 'bg-avatar-pink-bg',
        blue: 'bg-avatar-blue-bg',
        sky: 'bg-avatar-sky-bg',
        purple: 'bg-avatar-purple-bg',
        'light-gold': 'bg-avatar-light-gold-bg',
        salmon: 'bg-avatar-salmon-bg',
        ice: 'bg-avatar-ice-bg',
        lavender: 'bg-avatar-lavender-bg',
      },
      bordered: {
        true: 'border',
        false: 'border border-transparent',
      },
      disabled: {
        true: 'cursor-not-allowed',
        false: '',
      },
      clickable: {
        true: 'cursor-pointer focus-visible:outline-none focus-visible:shadow-focus-primary',
        false: '',
      },
    },
    compoundVariants: [
      {
        color: 'default',
        bordered: true,
        class: 'border-border-overlap',
      },
      {
        color: 'tiffany',
        bordered: true,
        class: 'border-avatar-tiffany-border',
      },
      {
        color: 'green',
        bordered: true,
        class: 'border-avatar-green-border',
      },
      {
        color: 'orange',
        bordered: true,
        class: 'border-avatar-orange-border',
      },
      {
        color: 'pink',
        bordered: true,
        class: 'border-avatar-pink-border',
      },
      {
        color: 'blue',
        bordered: true,
        class: 'border-avatar-blue-border',
      },
      {
        color: 'sky',
        bordered: true,
        class: 'border-avatar-sky-border',
      },
      {
        color: 'purple',
        bordered: true,
        class: 'border-avatar-purple-border',
      },
      {
        color: 'light-gold',
        bordered: true,
        class: 'border-avatar-light-gold-border',
      },
      {
        color: 'salmon',
        bordered: true,
        class: 'border-avatar-salmon-border',
      },
      {
        color: 'ice',
        bordered: true,
        class: 'border-avatar-ice-border',
      },
      {
        color: 'lavender',
        bordered: true,
        class: 'border-avatar-lavender-border',
      },
    ],
    defaultVariants: {
      size: 'md',
      color: 'default',
      bordered: true,
      disabled: false,
      clickable: false,
    },
  },
);

const fallbackVariants = cva(
  'inline-flex items-center justify-center',
  {
    variants: {
      color: {
        default: 'text-grayscale-opacity-600',
        tiffany: 'text-avatar-tiffany-fg',
        green: 'text-avatar-green-fg',
        orange: 'text-avatar-orange-fg',
        pink: 'text-avatar-pink-fg',
        blue: 'text-avatar-blue-fg',
        sky: 'text-avatar-sky-fg',
        purple: 'text-avatar-purple-fg',
        'light-gold': 'text-avatar-light-gold-fg',
        salmon: 'text-avatar-salmon-fg',
        ice: 'text-avatar-ice-fg',
        lavender: 'text-avatar-lavender-fg',
      },
    },
    defaultVariants: { color: 'default' },
  },
);

export type AvatarVariants = VariantProps<typeof avatarVariants>;
export type FallbackVariants = VariantProps<typeof fallbackVariants>;

export type AvatarSize = NonNullable<AvatarVariants['size']>;
export type AvatarColor = NonNullable<AvatarVariants['color']>;

type BaseAvatarRootProps = Omit<
  ComponentPropsWithoutRef<typeof BaseAvatar.Root>,
  'children' | 'className' | 'color'
>;

export type AvatarRootProps = BaseAvatarRootProps &
  Omit<CvaProps<AvatarVariants>, 'clickable'> & {
    children?: ReactNode;
    className?: string;
  };

export type AvatarImageProps = Omit<
  ComponentPropsWithoutRef<typeof BaseAvatar.Image>,
  'className'
> & {
  className?: string;
};

export type AvatarFallbackProps = Omit<
  ComponentPropsWithoutRef<typeof BaseAvatar.Fallback>,
  'className' | 'color'
> &
  CvaProps<FallbackVariants> & {
    className?: string;
  };

export type AvatarProps = Omit<AvatarRootProps, 'children'> & {
  name?: string;
  alt?: string;
  src?: string;
  fallback?: ReactNode;
  onLoadingStatusChange?: AvatarImageProps['onLoadingStatusChange'];
};

const AvatarRoot = function AvatarRoot({
  ref,
  ...props
}: Omit<AvatarRootProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseAvatar.Root>>;
}) {
  const {
    children,
    className,
    color = 'default',
    bordered = true,
    disabled = false,
    size = 'md',
    onClick,
    render,
    ...rootProps
  } = props;
  const isClickable = Boolean(onClick) && !disabled;

  return (
    <BaseAvatar.Root
      {...rootProps}
      ref={ref}
      data-slot="avatar"
      data-size={size}
      data-color={color}
      data-disabled={disabled ? '' : undefined}
      aria-disabled={disabled || undefined}
      onClick={disabled ? undefined : onClick}
      render={
        render ?? (isClickable ? <button type="button" /> : undefined)
      }
      className={cn(
        avatarVariants({
          size,
          color,
          bordered,
          disabled,
          clickable: isClickable,
        }),
        className,
      )}
    >
      {children}
    </BaseAvatar.Root>
  );
};

const AvatarImage = function AvatarImage({
  ref,
  ...props
}: Omit<AvatarImageProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseAvatar.Image>>;
}) {
  const { className, ...imageProps } = props;

  return (
    <BaseAvatar.Image
      {...imageProps}
      ref={ref}
      data-slot="avatar-image"
      className={cn('h-full w-full object-cover', className)}
    />
  );
};

const AvatarFallback = function AvatarFallback({
  ref,
  ...props
}: Omit<AvatarFallbackProps, 'ref'> & {
  ref?: Ref<ComponentRef<typeof BaseAvatar.Fallback>>;
}) {
  const { className, color = 'default', ...fallbackProps } = props;

  return (
    <BaseAvatar.Fallback
      {...fallbackProps}
      ref={ref}
      data-slot="avatar-fallback"
      className={cn(fallbackVariants({ color }), className)}
    />
  );
};

function AvatarGroup({
  className,
  ...props
}: ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        // The root is the group itself, so size its overlap with has-*, not group-has-*.
        'group/avatar-group flex -space-x-2 has-data-[size=lg]:-space-x-3 has-data-[size=xl]:-space-x-3 *:data-[color=default]:bg-background *:data-[slot=avatar]:isolate *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background',
        className,
      )}
      {...props}
    />
  );
}

function AvatarGroupCount({
  className,
  ...props
}: ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        'relative isolate inline-flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border-overlap bg-background font-sans text-xl leading-none text-grayscale-opacity-700 ring-2 ring-background',
        'group-has-data-[size=2xs]/avatar-group:size-5 group-has-data-[size=2xs]/avatar-group:text-[10px] group-has-data-[size=2xs]/avatar-group:[&>svg]:size-2',
        'group-has-data-[size=xs]/avatar-group:size-6 group-has-data-[size=xs]/avatar-group:text-xs group-has-data-[size=xs]/avatar-group:[&>svg]:size-2.5',
        'group-has-data-[size=sm]/avatar-group:size-8 group-has-data-[size=sm]/avatar-group:text-base group-has-data-[size=sm]/avatar-group:[&>svg]:size-3',
        'group-has-data-[size=lg]/avatar-group:size-12 group-has-data-[size=lg]/avatar-group:text-2xl group-has-data-[size=lg]/avatar-group:[&>svg]:size-4.5',
        'group-has-data-[size=xl]/avatar-group:size-[60px] group-has-data-[size=xl]/avatar-group:text-[32px] group-has-data-[size=xl]/avatar-group:[&>svg]:size-6',
        '[&>svg]:size-4',
        className,
      )}
      {...props}
    />
  );
}

/** Kana, CJK ideographs, and Hangul: names in these scripts show one character. */
const CJK_PATTERN =
  /[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff\uac00-\ud7af]/;

function getInitials(name: string | undefined) {
  const words = name?.trim().split(/\s+/).filter(Boolean) ?? [];
  const [firstWord] = words;
  if (!firstWord) return undefined;
  if (words.some((word) => CJK_PATTERN.test(word))) {
    return Array.from(firstWord)[0];
  }
  return words
    .slice(0, 2)
    .map((word) => Array.from(word)[0]?.toUpperCase())
    .join('');
}

function Avatar(props: AvatarProps) {
  const {
    name,
    alt = 'Avatar',
    color = 'default',
    disabled = false,
    size = 'md',
    src,
    fallback,
    onLoadingStatusChange,
    ...rootProps
  } = props;
  const initials = getInitials(name);

  return (
    <AvatarRoot
      {...rootProps}
      color={color}
      disabled={disabled}
      size={size}
    >
      <AvatarImage
        src={src}
        alt={alt}
        onLoadingStatusChange={onLoadingStatusChange}
      />
      <AvatarFallback color={color} delay={300}>
        {fallback ?? initials ?? (
          <UserIcon data-slot="avatar-placeholder-icon" />
        )}
      </AvatarFallback>
      {disabled && (
        <span
          data-slot="avatar-disabled-overlay"
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 inline-flex items-center justify-center text-white',
            'before:absolute before:inset-0 before:bg-grayscale-opacity-500 before:content-[""]',
            '[&_svg]:absolute [&_svg]:inset-1/2 [&_svg]:w-3/4 [&_svg]:-translate-x-1/2 [&_svg]:-translate-y-1/2',
          )}
        >
          <BanIcon />
        </span>
      )}
    </AvatarRoot>
  );
}

export {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
  AvatarRoot,
};
