import { XmarkIcon } from '@/icons/XmarkIcon';
import { type CvaProps, cn } from '@/lib/utils';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import type {
  DialogBackdrop as BaseDialogBackdrop,
  DialogClose as BaseDialogClose,
  DialogDescription as BaseDialogDescription,
  DialogPopup as BaseDialogPopup,
  DialogPortal as BaseDialogPortal,
  DialogRoot as BaseDialogRoot,
  DialogTitle as BaseDialogTitle,
  DialogTrigger as BaseDialogTrigger,
  DialogViewport as BaseDialogViewport,
} from '@base-ui/react/dialog';
import { type VariantProps, cva } from 'class-variance-authority';
import type { ComponentPropsWithoutRef, Ref } from 'react';

type ClassNameProp<State> =
  | string
  | ((state: State) => string | undefined);

function mergeClassName<State>(
  baseClassName: string,
  className?: ClassNameProp<State>,
) {
  if (typeof className === 'function') {
    return (state: State) => cn(baseClassName, className(state));
  }

  return cn(baseClassName, className);
}

const dialogPopupVariants = cva(
  'relative box-border flex w-full max-h-full min-h-0 flex-col overflow-hidden rounded-[var(--radius-sm)] bg-background font-sans text-grayscale-opacity-800 shadow-top-level outline-none duration-150 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
  {
    variants: {
      size: {
        small: 'max-w-[360px]',
        medium: 'max-w-[600px]',
        large: 'max-w-[800px]',
        max: 'max-w-[1200px]',
      },
    },
    defaultVariants: {
      size: 'medium',
    },
  },
);

export type DialogProps<Payload = unknown> =
  BaseDialogRoot.Props<Payload>;

function Dialog<Payload = unknown>(props: DialogProps<Payload>) {
  return <BaseDialog.Root {...props} />;
}

export type DialogTriggerProps<Payload = unknown> =
  BaseDialogTrigger.Props<Payload>;

const DialogTrigger = function DialogTrigger({
  type = 'button',
  ref,
  ...props
}: Omit<DialogTriggerProps, 'ref'> & {
  ref?: Ref<HTMLButtonElement>;
}) {
  return (
    <BaseDialog.Trigger
      ref={ref}
      type={type}
      data-slot="dialog-trigger"
      {...props}
    />
  );
};

export type DialogPortalProps = BaseDialogPortal.Props;

const DialogPortal = function DialogPortal({
  ref,
  ...props
}: Omit<DialogPortalProps, 'ref'> & { ref?: Ref<HTMLDivElement> }) {
  return <BaseDialog.Portal ref={ref} {...props} />;
};

export type DialogBackdropProps = BaseDialogBackdrop.Props;

const DialogBackdrop = function DialogBackdrop({
  className,
  ref,
  ...props
}: Omit<DialogBackdropProps, 'ref'> & { ref?: Ref<HTMLDivElement> }) {
  return (
    <BaseDialog.Backdrop
      ref={ref}
      data-slot="dialog-backdrop"
      className={mergeClassName<BaseDialogBackdrop.State>(
        'fixed inset-0 z-[9998] bg-grayscale-opacity-400 backdrop-blur-[4px] duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0',
        className,
      )}
      {...props}
    />
  );
};

export type DialogViewportProps = BaseDialogViewport.Props;

const DialogViewport = function DialogViewport({
  className,
  ref,
  ...props
}: Omit<DialogViewportProps, 'ref'> & { ref?: Ref<HTMLDivElement> }) {
  return (
    <BaseDialog.Viewport
      ref={ref}
      data-slot="dialog-viewport"
      className={mergeClassName<BaseDialogViewport.State>(
        'fixed inset-0 z-[9999] flex min-h-dvh items-center justify-center overflow-y-auto px-10 pt-10 pb-15',
        className,
      )}
      {...props}
    />
  );
};

export type DialogPopupVariants = VariantProps<
  typeof dialogPopupVariants
>;

export type DialogPopupProps = BaseDialogPopup.Props &
  CvaProps<DialogPopupVariants> & {
    /** Renders the ✕ in the header's top-right corner. */
    showCloseButton?: boolean;
  };

const DialogPopup = function DialogPopup({
  children,
  className,
  showCloseButton = true,
  size = 'medium',
  ref,
  ...props
}: Omit<DialogPopupProps, 'ref'> & { ref?: Ref<HTMLDivElement> }) {
  const popupProps = { ...props } as typeof props &
    Record<string, unknown>;
  const dataSlot = popupProps['data-slot'];
  delete popupProps['data-slot'];
  delete popupProps['data-size'];

  return (
    <BaseDialog.Popup
      ref={ref}
      className={mergeClassName<BaseDialogPopup.State>(
        dialogPopupVariants({ size }),
        className,
      )}
      {...popupProps}
      data-slot={
        typeof dataSlot === 'string' ? dataSlot : 'dialog-popup'
      }
      data-size={size}
    >
      {children}
      {/* Last in the DOM so opening focuses the first field, not the ✕. */}
      {showCloseButton && (
        <DialogClose className="absolute top-2 right-3" />
      )}
    </BaseDialog.Popup>
  );
};

export type DialogContentProps = DialogPopupProps;

/**
 * The popup with its portal, backdrop and viewport, like shadcn's
 * `DialogContent`. Takes the same props as `DialogPopup`; use the separate
 * parts when the backdrop or viewport needs its own props.
 */
const DialogContent = function DialogContent({
  ref,
  ...props
}: Omit<DialogContentProps, 'ref'> & { ref?: Ref<HTMLDivElement> }) {
  return (
    <DialogPortal>
      <DialogBackdrop />
      <DialogViewport>
        <DialogPopup
          ref={ref}
          {...props}
          data-slot="dialog-content"
        />
      </DialogViewport>
    </DialogPortal>
  );
};

export type DialogTitleProps = BaseDialogTitle.Props;

const DialogTitle = function DialogTitle({
  className,
  ref,
  ...props
}: Omit<DialogTitleProps, 'ref'> & {
  ref?: Ref<HTMLHeadingElement>;
}) {
  return (
    <BaseDialog.Title
      ref={ref}
      data-slot="dialog-title"
      className={mergeClassName<BaseDialogTitle.State>(
        'font-sans text-base leading-6 font-medium text-grayscale-opacity-900',
        className,
      )}
      {...props}
    />
  );
};

export type DialogDescriptionProps = BaseDialogDescription.Props;

const DialogDescription = function DialogDescription({
  className,
  ref,
  ...props
}: Omit<DialogDescriptionProps, 'ref'> & {
  ref?: Ref<HTMLParagraphElement>;
}) {
  return (
    <BaseDialog.Description
      ref={ref}
      data-slot="dialog-description"
      className={mergeClassName<BaseDialogDescription.State>(
        'font-sans text-sm leading-5 text-grayscale-opacity-600',
        className,
      )}
      {...props}
    />
  );
};

export type DialogCloseProps = BaseDialogClose.Props;

const DialogClose = function DialogClose({
  children,
  className,
  render,
  type = 'button',
  'aria-label': ariaLabel,
  ref,
  ...props
}: Omit<DialogCloseProps, 'ref'> & { ref?: Ref<HTMLButtonElement> }) {
  const hasChildren = children !== undefined && children !== null;
  const hasCustomRender = render !== undefined;

  return (
    <BaseDialog.Close
      ref={ref}
      type={type}
      render={render}
      data-slot="dialog-close"
      aria-label={
        ariaLabel ??
        (hasChildren || hasCustomRender ? undefined : 'Close')
      }
      className={
        hasCustomRender
          ? className
          : mergeClassName<BaseDialogClose.State>(
              'inline-flex h-6 cursor-pointer items-center justify-center rounded-sm font-sans text-sm leading-5 text-grayscale-opacity-800 transition-colors duration-200 hover:text-grayscale-opacity-600 focus-visible:shadow-focus-primary focus-visible:outline-none disabled:cursor-not-allowed disabled:text-grayscale-opacity-300 data-disabled:cursor-not-allowed data-disabled:text-grayscale-opacity-300',
              className,
            )
      }
      {...props}
    >
      {hasChildren || hasCustomRender ? (
        children
      ) : (
        <XmarkIcon className="size-[22px]" />
      )}
    </BaseDialog.Close>
  );
};

export type DialogHeaderProps = ComponentPropsWithoutRef<'div'>;

const DialogHeader = function DialogHeader({
  className,
  ref,
  ...props
}: Omit<DialogHeaderProps, 'ref'> & { ref?: Ref<HTMLDivElement> }) {
  // Right padding leaves room for the popup's ✕ (12px inset + 24px + 12px gap).
  return (
    <div
      ref={ref}
      data-slot="dialog-header"
      className={cn(
        'flex flex-col gap-1 border-b border-b-border bg-background py-2 pr-12 pl-4',
        className,
      )}
      {...props}
    />
  );
};

export type DialogBodyProps = ComponentPropsWithoutRef<'div'>;

const DialogBody = function DialogBody({
  className,
  ref,
  ...props
}: Omit<DialogBodyProps, 'ref'> & { ref?: Ref<HTMLDivElement> }) {
  return (
    <div
      ref={ref}
      data-slot="dialog-body"
      className={cn(
        'min-h-0 flex-1 overflow-auto px-4 py-6 text-sm text-grayscale-opacity-700',
        className,
      )}
      {...props}
    />
  );
};

export type DialogFooterProps = ComponentPropsWithoutRef<'div'>;

const DialogFooter = function DialogFooter({
  className,
  ref,
  ...props
}: Omit<DialogFooterProps, 'ref'> & { ref?: Ref<HTMLDivElement> }) {
  return (
    <div
      ref={ref}
      data-slot="dialog-footer"
      className={cn(
        'flex items-center justify-end gap-2 border-t border-t-border bg-background/60 px-4 py-2 backdrop-blur-[4px]',
        className,
      )}
      {...props}
    />
  );
};

export {
  Dialog,
  DialogBackdrop,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  DialogViewport,
};
