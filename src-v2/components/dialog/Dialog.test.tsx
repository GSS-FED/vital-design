import { Button } from '@/components/button/Button';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { expect, it, vi } from 'vitest';
import {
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
} from './Dialog';

function renderDialog({
  defaultOpen,
  onOpenChange = vi.fn(),
}: {
  defaultOpen?: boolean;
  onOpenChange?: DialogPropsOnOpenChange;
} = {}) {
  render(
    <Dialog defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <DialogTrigger>Open Dialog</DialogTrigger>
      <DialogPortal>
        <DialogBackdrop />
        <DialogViewport>
          <DialogPopup>
            <DialogHeader data-testid="dialog-header">
              <DialogTitle>Confirm changes</DialogTitle>
              <DialogDescription>
                Review your updates before continuing.
              </DialogDescription>
            </DialogHeader>
            <DialogBody>Dialog body content</DialogBody>
            <DialogFooter>
              <DialogClose>Cancel</DialogClose>
            </DialogFooter>
          </DialogPopup>
        </DialogViewport>
      </DialogPortal>
    </Dialog>,
  );
}

type DialogPropsOnOpenChange = NonNullable<
  React.ComponentProps<typeof Dialog>['onOpenChange']
>;

it('opens the dialog from the trigger and renders title and description', async () => {
  const user = userEvent.setup();
  renderDialog();

  await user.click(
    screen.getByRole('button', { name: 'Open Dialog' }),
  );

  expect(
    await screen.findByRole('dialog', { name: 'Confirm changes' }),
  ).toBeInTheDocument();
  expect(screen.getByText('Confirm changes')).toBeInTheDocument();
  expect(
    screen.getByText('Review your updates before continuing.'),
  ).toBeInTheDocument();
});

it('closes the dialog and calls onOpenChange when the close button is clicked', async () => {
  const user = userEvent.setup();
  const onOpenChange = vi.fn();
  renderDialog({ onOpenChange });

  await user.click(
    screen.getByRole('button', { name: 'Open Dialog' }),
  );
  await user.click(screen.getByRole('button', { name: 'Close' }));

  expect(onOpenChange).toHaveBeenCalledWith(true, expect.any(Object));
  expect(onOpenChange).toHaveBeenCalledWith(
    false,
    expect.any(Object),
  );
  await waitFor(() => {
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

it('renders in controlled open mode', () => {
  render(
    <Dialog open>
      <DialogPortal>
        <DialogViewport>
          <DialogPopup>
            <DialogTitle>Controlled dialog</DialogTitle>
            <DialogDescription>
              Controlled description
            </DialogDescription>
          </DialogPopup>
        </DialogViewport>
      </DialogPortal>
    </Dialog>,
  );

  expect(
    screen.getByRole('dialog', { name: 'Controlled dialog' }),
  ).toBeInTheDocument();
});

it('applies popup size, custom className, and style', () => {
  render(
    <Dialog defaultOpen>
      <DialogPortal>
        <DialogViewport>
          <DialogPopup
            size="large"
            className="custom-dialog-popup"
            style={{ width: '520px' }}
            data-testid="dialog-popup"
          >
            <DialogTitle>Styled dialog</DialogTitle>
          </DialogPopup>
        </DialogViewport>
      </DialogPortal>
    </Dialog>,
  );

  const popup = screen.getByTestId('dialog-popup');
  expect(popup).toHaveAttribute('data-slot', 'dialog-popup');
  expect(popup).toHaveAttribute('data-size', 'large');
  expect(popup).toHaveClass('max-w-[800px]');
  expect(popup).toHaveClass('custom-dialog-popup');
  expect(popup).toHaveStyle({ width: '520px' });
});

it('includes the shared modal motion classes', () => {
  render(
    <Dialog defaultOpen>
      <DialogPortal>
        <DialogBackdrop data-testid="dialog-backdrop" />
        <DialogViewport>
          <DialogPopup data-testid="dialog-popup">
            <DialogTitle>Animated dialog</DialogTitle>
          </DialogPopup>
        </DialogViewport>
      </DialogPortal>
    </Dialog>,
  );

  expect(screen.getByTestId('dialog-backdrop')).toHaveClass(
    'duration-150',
    'data-open:animate-in',
    'data-closed:animate-out',
  );
  expect(screen.getByTestId('dialog-popup')).toHaveClass(
    'duration-150',
    'data-open:animate-in',
    'data-open:zoom-in-95',
    'data-closed:animate-out',
    'data-closed:zoom-out-95',
  );
});

it('supports the styled parts', () => {
  renderDialog({ defaultOpen: true });

  expect(
    screen.getByRole('dialog', { name: 'Confirm changes' }),
  ).toBeInTheDocument();
  expect(screen.getByTestId('dialog-header')).toHaveClass(
    'bg-background',
    'border-b',
  );
  expect(screen.getByText('Confirm changes')).toHaveClass(
    'text-grayscale-opacity-900',
  );
  expect(screen.getByRole('button', { name: 'Close' })).toHaveClass(
    'text-grayscale-opacity-800',
  );
  expect(screen.getByText('Dialog body content')).toBeInTheDocument();
});

it('supports the named export surface', () => {
  render(
    <Dialog defaultOpen>
      <DialogTrigger>Open named dialog</DialogTrigger>
      <DialogPortal>
        <DialogBackdrop />
        <DialogViewport>
          <DialogPopup>
            <DialogHeader>
              <DialogTitle>Named dialog</DialogTitle>
            </DialogHeader>
            <DialogBody>
              <DialogDescription>
                Named exports compose the same dialog parts.
              </DialogDescription>
            </DialogBody>
            <DialogFooter>
              <DialogClose>Done</DialogClose>
            </DialogFooter>
          </DialogPopup>
        </DialogViewport>
      </DialogPortal>
    </Dialog>,
  );

  expect(
    screen.getByRole('dialog', { name: 'Named dialog' }),
  ).toBeInTheDocument();
  expect(
    screen.getByText('Named exports compose the same dialog parts.'),
  ).toBeInTheDocument();
});

it('does not paint default trigger styles onto a composed Button', () => {
  render(
    <Dialog>
      <DialogTrigger render={<Button theme="alarm">Open</Button>} />
    </Dialog>,
  );

  const trigger = screen.getByRole('button', { name: 'Open' });
  expect(trigger).toHaveClass('bg-destructive-500');
  expect(trigger).not.toHaveClass('bg-primary-500');
  expect(trigger).toHaveAttribute('data-slot', 'dialog-trigger');
  expect(trigger).toHaveAttribute('data-theme', 'alarm');
});

it('renders the close button last so opening focuses the first field', async () => {
  const user = userEvent.setup();
  render(
    <Dialog>
      <DialogTrigger>Open Dialog</DialogTrigger>
      <DialogPortal>
        <DialogViewport>
          <DialogPopup>
            <DialogHeader>
              <DialogTitle>Rename</DialogTitle>
            </DialogHeader>
            <DialogBody>
              <input aria-label="Name" />
            </DialogBody>
          </DialogPopup>
        </DialogViewport>
      </DialogPortal>
    </Dialog>,
  );

  await user.click(
    screen.getByRole('button', { name: 'Open Dialog' }),
  );

  await waitFor(() =>
    expect(
      screen.getByRole('textbox', { name: 'Name' }),
    ).toHaveFocus(),
  );
  expect(
    screen.getByRole('button', { name: 'Close' }),
  ).toBeInTheDocument();
});

it('omits the close button with showCloseButton={false}', () => {
  render(
    <Dialog defaultOpen>
      <DialogPortal>
        <DialogViewport>
          <DialogPopup showCloseButton={false}>
            <DialogTitle>No close button</DialogTitle>
          </DialogPopup>
        </DialogViewport>
      </DialogPortal>
    </Dialog>,
  );

  expect(
    screen.queryByRole('button', { name: 'Close' }),
  ).not.toBeInTheDocument();
});

it('DialogContent renders the portal, backdrop, viewport and popup', () => {
  const ref = createRef<HTMLDivElement>();
  render(
    <Dialog defaultOpen>
      <DialogContent ref={ref} className="custom-content">
        <DialogTitle>Content dialog</DialogTitle>
      </DialogContent>
    </Dialog>,
  );

  const popup = screen.getByRole('dialog', {
    name: 'Content dialog',
  });
  expect(ref.current).toBe(popup);
  expect(popup).toHaveAttribute('data-slot', 'dialog-content');
  expect(popup).toHaveAttribute('data-size', 'medium');
  expect(popup).toHaveClass('max-w-[600px]', 'custom-content');
  // eslint-disable-next-line testing-library/no-node-access
  expect(popup.parentElement).toHaveAttribute(
    'data-slot',
    'dialog-viewport',
  );
  expect(
    // eslint-disable-next-line testing-library/no-node-access
    document.querySelector('[data-slot="dialog-backdrop"]'),
  ).toBeInTheDocument();
  expect(
    screen.getByRole('button', { name: 'Close' }),
  ).toBeInTheDocument();
});

it('DialogContent takes the popup props', () => {
  render(
    <Dialog defaultOpen>
      <DialogContent size="small" showCloseButton={false}>
        <DialogTitle>Small dialog</DialogTitle>
      </DialogContent>
    </Dialog>,
  );

  const popup = screen.getByRole('dialog', { name: 'Small dialog' });
  expect(popup).toHaveAttribute('data-slot', 'dialog-content');
  expect(popup).toHaveAttribute('data-size', 'small');
  expect(popup).toHaveClass('max-w-[360px]');
  expect(
    screen.queryByRole('button', { name: 'Close' }),
  ).not.toBeInTheDocument();
});

it('keeps the resolved dialog size when a data-size attribute is also passed', () => {
  render(
    <Dialog defaultOpen>
      <DialogContent size="large" data-size="small">
        <DialogTitle>Large dialog</DialogTitle>
      </DialogContent>
    </Dialog>,
  );

  const popup = screen.getByRole('dialog', { name: 'Large dialog' });
  expect(popup).toHaveAttribute('data-slot', 'dialog-content');
  expect(popup).toHaveAttribute('data-size', 'large');
  expect(popup).toHaveClass('max-w-[800px]');
});

it('labels the close button with closeLabel', () => {
  render(
    <Dialog defaultOpen>
      <DialogContent closeLabel="關閉">
        <DialogTitle>重新命名</DialogTitle>
      </DialogContent>
    </Dialog>,
  );

  expect(
    screen.getByRole('button', { name: '關閉' }),
  ).toBeInTheDocument();
});
