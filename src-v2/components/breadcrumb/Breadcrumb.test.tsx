import {
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../dropdown-menu/DropdownMenu';
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from './Breadcrumb';

// A class, not an arrow function: the mock is called with `new`.
const ResizeObserverMock = vi.fn(
  class {
    observe = vi.fn();
    unobserve = vi.fn();
    disconnect = vi.fn();
  },
);

vi.stubGlobal('ResizeObserver', ResizeObserverMock);

function renderBreadcrumb(size?: 'sm' | 'lg') {
  return render(
    <Breadcrumb>
      <BreadcrumbList size={size}>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/library">Library</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Current</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>,
  );
}

it('renders a breadcrumb navigation landmark with slots', () => {
  renderBreadcrumb();

  const nav = screen.getByRole('navigation', { name: 'breadcrumb' });
  expect(nav).toHaveAttribute('data-slot', 'breadcrumb');
  expect(screen.getByRole('list')).toHaveAttribute(
    'data-slot',
    'breadcrumb-list',
  );
});

it('renders links as anchors with muted and hover styles', () => {
  renderBreadcrumb();

  const link = screen.getByRole('link', { name: 'Home' });
  expect(link).toHaveAttribute('href', '/');
  expect(link).toHaveAttribute('data-slot', 'breadcrumb-link');
  expect(link).toHaveClass(
    'text-grayscale-opacity-500',
    'hover:text-primary-400',
  );
});

it('marks the current page', () => {
  renderBreadcrumb();

  const page = screen.getByText('Current');
  expect(page).toHaveAttribute('data-slot', 'breadcrumb-page');
  expect(page).toHaveAttribute('aria-current', 'page');
  expect(page).toHaveAttribute('aria-disabled', 'true');
  expect(page).toHaveClass('text-grayscale-opacity-900');
});

it('renders a presentational separator with default content', () => {
  render(
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator data-testid="separator" />
        <BreadcrumbItem>
          <BreadcrumbPage>Current</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>,
  );

  const separator = screen.getByTestId('separator');
  expect(separator).toHaveAttribute(
    'data-slot',
    'breadcrumb-separator',
  );
  expect(separator).toHaveAttribute('aria-hidden', 'true');
  expect(separator).not.toBeEmptyDOMElement();
});

it('uses small typography by default', () => {
  renderBreadcrumb();

  expect(
    screen.getByRole('navigation', { name: 'breadcrumb' }),
  ).toHaveAttribute('data-size', 'sm');
  expect(screen.getByRole('list')).toHaveAttribute('data-size', 'sm');

  expect(screen.getByRole('list')).toHaveClass(
    'text-sm',
    'leading-5',
    'font-normal',
  );
});

it('applies the large size typography on the list', () => {
  renderBreadcrumb('lg');

  expect(
    screen.getByRole('navigation', { name: 'breadcrumb' }),
  ).toHaveAttribute('data-size', 'lg');
  expect(screen.getByRole('list')).toHaveAttribute('data-size', 'lg');

  expect(screen.getByRole('list')).toHaveClass(
    'text-xl',
    'leading-8',
    'font-medium',
  );
});

it('copies size through a fragment onto the nav', () => {
  render(
    <Breadcrumb>
      <>
        <BreadcrumbList size="lg">
          <BreadcrumbItem>
            <BreadcrumbPage>Current</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </>
    </Breadcrumb>,
  );

  expect(
    screen.getByRole('navigation', { name: 'breadcrumb' }),
  ).toHaveAttribute('data-size', 'lg');
  expect(screen.getByRole('list')).toHaveAttribute('data-size', 'lg');
  expect(screen.getByRole('list')).toHaveClass('text-xl');
});

it('uses Breadcrumb size for a list wrapped in another component', () => {
  function WrappedList() {
    return (
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbPage>Current</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    );
  }

  render(
    <Breadcrumb size="lg">
      <WrappedList />
    </Breadcrumb>,
  );

  expect(
    screen.getByRole('navigation', { name: 'breadcrumb' }),
  ).toHaveAttribute('data-size', 'lg');
  expect(screen.getByRole('list')).toHaveClass(
    'group-data-[size=lg]/breadcrumb:text-xl',
    'group-data-[size=lg]/breadcrumb:leading-8',
    'group-data-[size=lg]/breadcrumb:font-medium',
  );
});

it('does not claim sm when a wrapped list is the only place size is set', () => {
  function WrappedList() {
    return (
      <BreadcrumbList size="lg">
        <BreadcrumbItem>
          <BreadcrumbPage>Current</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    );
  }

  render(
    <Breadcrumb>
      <WrappedList />
    </Breadcrumb>,
  );

  expect(
    screen.getByRole('navigation', { name: 'breadcrumb' }),
  ).not.toHaveAttribute('data-size');
  expect(screen.getByRole('list')).toHaveAttribute('data-size', 'lg');
  expect(screen.getByRole('list')).toHaveClass('text-xl');
});

it('lets the nav size override a different list size', () => {
  render(
    <Breadcrumb size="sm">
      <BreadcrumbList size="lg">
        <BreadcrumbItem>
          <BreadcrumbPage>Current</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>,
  );

  const list = screen.getByRole('list');
  expect(
    screen.getByRole('navigation', { name: 'breadcrumb' }),
  ).toHaveAttribute('data-size', 'sm');
  expect(list).toHaveAttribute('data-size', 'lg');
  expect(list).toHaveClass(
    'text-xl',
    'group-data-[size=sm]/breadcrumb:text-sm',
    'group-data-[size=sm]/breadcrumb:font-normal',
  );
});

it('supports the render prop for custom link elements', () => {
  render(
    <BreadcrumbLink render={<button type="button" />}>
      Back
    </BreadcrumbLink>,
  );

  const button = screen.getByRole('button', { name: 'Back' });
  expect(button).toHaveAttribute('data-slot', 'breadcrumb-link');
});

it('allows overriding the separator content', () => {
  render(
    <BreadcrumbSeparator data-testid="separator">
      /
    </BreadcrumbSeparator>,
  );

  expect(screen.getByTestId('separator')).toHaveTextContent('/');
});

it('renders an ellipsis with an accessible label', () => {
  render(
    <button type="button">
      <BreadcrumbEllipsis data-testid="ellipsis" />
    </button>,
  );

  expect(screen.getByTestId('ellipsis')).toHaveAttribute(
    'data-slot',
    'breadcrumb-ellipsis',
  );
  expect(
    screen.getByRole('button', { name: 'More' }),
  ).toBeInTheDocument();
  expect(screen.getByText('More')).toHaveClass('sr-only');
});

it('opens hidden levels from an ellipsis menu', async () => {
  render(
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/projects">Projects</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <BreadcrumbLink
                  render={<button type="button" />}
                  aria-label="Show hidden pages"
                />
              }
            >
              <BreadcrumbEllipsis />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem render={<a href="/website" />}>
                Website
              </DropdownMenuItem>
              <DropdownMenuItem render={<a href="/analytics" />}>
                Analytics
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>,
  );

  const trigger = screen.getByRole('button', {
    name: 'Show hidden pages',
  });
  expect(trigger).toHaveClass('hover:text-primary-400');
  fireEvent.click(trigger);

  await waitFor(() => {
    expect(
      screen.getByRole('menuitem', { name: 'Website' }),
    ).toHaveAttribute('href', '/website');
  });
  expect(
    screen.getByRole('menuitem', { name: 'Analytics' }),
  ).toHaveAttribute('href', '/analytics');
});
