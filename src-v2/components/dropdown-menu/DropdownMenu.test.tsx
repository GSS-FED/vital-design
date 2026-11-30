import {
  fireEvent,
  queryAllByAttribute,
  queryByAttribute,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Button } from '../button/Button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from './DropdownMenu';

// A class, not an arrow function: the mock is called with `new`.
const ResizeObserverMock = vi.fn(
  class {
    observe = vi.fn();
    unobserve = vi.fn();
    disconnect = vi.fn();
  },
);

vi.stubGlobal('ResizeObserver', ResizeObserverMock);
window.HTMLElement.prototype.scrollIntoView = vi.fn();

describe('DropdownMenu', () => {
  it('renders trigger with data-slot', () => {
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Open</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>First</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    expect(screen.getByText('Open')).toHaveAttribute(
      'data-slot',
      'dropdown-menu-trigger',
    );
  });

  it('opens on trigger click and renders items', async () => {
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Open</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>First</DropdownMenuItem>
          <DropdownMenuItem>Second</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByText('Open'));

    await waitFor(() => {
      expect(screen.getByText('First')).toBeInTheDocument();
    });
    expect(screen.getByText('Second')).toBeInTheDocument();
  });

  it('includes the shared floating motion classes', async () => {
    const { baseElement } = render(
      <DropdownMenu>
        <DropdownMenuTrigger>Open</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>First</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByText('Open'));

    await waitFor(() => {
      expect(screen.getByText('First')).toBeInTheDocument();
    });

    const content = queryByAttribute(
      'data-slot',
      baseElement,
      'dropdown-menu-content',
    );

    expect(content).toHaveClass(
      'origin-(--transform-origin)',
      'duration-100',
      'ease-out',
      'data-open:animate-in',
      'data-closed:animate-out',
      'data-closed:duration-75',
      'data-closed:ease-in',
      'data-[side=bottom]:slide-in-from-top-2',
    );
  });

  it('opens when the trigger renders a Button', async () => {
    render(
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button>Actions</Button>} />
        <DropdownMenuContent>
          <DropdownMenuItem>New file</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByText('Actions'));

    await waitFor(() => {
      expect(screen.getByText('New file')).toBeInTheDocument();
    });
  });

  it('renders labeled groups', async () => {
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Open</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuLabel>Account</DropdownMenuLabel>
            <DropdownMenuItem>Profile</DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByText('Open'));

    await waitFor(() => {
      expect(screen.getByText('Account')).toBeInTheDocument();
    });
    expect(screen.getByText('Profile')).toBeInTheDocument();
  });

  it('styles a destructive item with red text', async () => {
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Open</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Edit</DropdownMenuItem>
          <DropdownMenuItem variant="destructive">
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByText('Open'));

    const destructive = await screen.findByRole('menuitem', {
      name: 'Delete',
    });
    const regular = screen.getByRole('menuitem', { name: 'Edit' });

    expect(destructive).toHaveAttribute(
      'data-variant',
      'destructive',
    );
    expect(destructive).toHaveClass('text-destructive-500');
    expect(destructive).not.toHaveClass('text-grayscale-opacity-800');
    expect(regular).toHaveAttribute('data-variant', 'default');
    expect(regular).toHaveClass('text-grayscale-opacity-800');
    expect(regular).not.toHaveClass('text-destructive-500');
  });

  it('fires onClick on item select', async () => {
    const onClick = vi.fn();

    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Open</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={onClick}>
            Take action
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByText('Open'));

    await waitFor(() => {
      expect(screen.getByText('Take action')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Take action'));

    expect(onClick).toHaveBeenCalled();
  });

  it('does not fire onClick on disabled item', async () => {
    const onClick = vi.fn();

    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Open</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem disabled onClick={onClick}>
            Disabled action
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByText('Open'));

    await waitFor(() => {
      expect(screen.getByText('Disabled action')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Disabled action'));

    expect(onClick).not.toHaveBeenCalled();
  });

  it('does not render indicators for unchecked checkbox and radio items', async () => {
    const { baseElement } = render(
      <DropdownMenu>
        <DropdownMenuTrigger>Open</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuCheckboxItem checked={false}>
            Hidden checkbox mark
          </DropdownMenuCheckboxItem>
          <DropdownMenuRadioGroup value="a">
            <DropdownMenuRadioItem value="a">
              Selected option
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="b">
              Unselected option
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByText('Open'));

    await waitFor(() => {
      expect(screen.getByText('Selected option')).toBeInTheDocument();
    });

    expect(
      queryAllByAttribute(
        'data-slot',
        baseElement,
        'dropdown-menu-checkbox-item-indicator',
      ),
    ).toHaveLength(0);
    expect(
      queryAllByAttribute(
        'data-slot',
        baseElement,
        'dropdown-menu-radio-item-indicator',
      ),
    ).toHaveLength(1);
    expect(
      screen.getByRole('menuitemradio', {
        name: 'Unselected option',
      }),
    ).not.toBeChecked();
  });

  it('toggles a checkbox item via onCheckedChange', async () => {
    const onCheckedChange = vi.fn<(value: boolean) => void>();

    function Harness() {
      const [checked, setChecked] = useState(false);

      return (
        <DropdownMenu>
          <DropdownMenuTrigger>Open</DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuCheckboxItem
              checked={checked}
              onCheckedChange={(next) => {
                setChecked(next);
                onCheckedChange(next);
              }}
            >
              Toggle me
            </DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }

    render(<Harness />);

    fireEvent.click(screen.getByText('Open'));

    await waitFor(() => {
      expect(screen.getByText('Toggle me')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Toggle me'));

    expect(onCheckedChange).toHaveBeenCalled();
    expect(onCheckedChange.mock.calls[0]?.[0]).toBe(true);
  });

  it('selects a radio item exclusively', async () => {
    const onValueChange = vi.fn<(value: string) => void>();

    function Harness() {
      const [value, setValue] = useState('a');

      return (
        <DropdownMenu>
          <DropdownMenuTrigger>Open</DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuRadioGroup
              value={value}
              onValueChange={(next: unknown) => {
                const nextValue = String(next);
                setValue(nextValue);
                onValueChange(nextValue);
              }}
            >
              <DropdownMenuRadioItem value="a">
                Option A
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="b">
                Option B
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }

    render(<Harness />);

    fireEvent.click(screen.getByText('Open'));

    await waitFor(() => {
      expect(screen.getByText('Option B')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Option B'));

    expect(onValueChange).toHaveBeenCalled();
    expect(onValueChange.mock.calls[0]?.[0]).toBe('b');
  });

  it('portals content into portalContainer when provided', async () => {
    const portalContainer = document.createElement('div');
    portalContainer.setAttribute('data-testid', 'custom-portal');
    document.body.appendChild(portalContainer);

    try {
      render(
        <DropdownMenu>
          <DropdownMenuTrigger>Open</DropdownMenuTrigger>
          <DropdownMenuContent portalContainer={portalContainer}>
            <DropdownMenuItem>Portaled item</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>,
      );

      fireEvent.click(screen.getByText('Open'));

      await waitFor(() => {
        expect(screen.getByText('Portaled item')).toBeInTheDocument();
      });

      const content = queryByAttribute(
        'data-slot',
        portalContainer,
        'dropdown-menu-content',
      );

      expect(content).not.toBeNull();
      expect(portalContainer.contains(content)).toBe(true);
      expect(content).toContainElement(
        screen.getByText('Portaled item'),
      );
    } finally {
      portalContainer.remove();
    }
  });

  it('keeps the closed menu mounted with keepMounted', () => {
    const { baseElement } = render(
      <DropdownMenu>
        <DropdownMenuTrigger>Open</DropdownMenuTrigger>
        <DropdownMenuContent keepMounted>
          <DropdownMenuItem>Kept item</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    expect(
      queryByAttribute(
        'data-slot',
        baseElement,
        'dropdown-menu-content',
      ),
    ).toContainElement(screen.getByText('Kept item'));
  });
});
