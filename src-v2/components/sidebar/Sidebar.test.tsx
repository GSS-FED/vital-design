import { Button } from '@/components/button/Button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/collapsible/Collapsible';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/dropdown-menu/DropdownMenu';
import { useIsMobile } from '@/hooks/useIsMobile';
import {
  fireEvent,
  queryByAttribute,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { CSSProperties } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from './Sidebar';

vi.mock('@/hooks/useIsMobile', () => ({
  useIsMobile: vi.fn(() => false),
}));

const mockedUseIsMobile = vi.mocked(useIsMobile);

function findSlot(container: HTMLElement, slot: string): HTMLElement {
  const el = queryByAttribute('data-slot', container, slot);
  if (!el) {
    throw new Error(`Could not find [data-slot="${slot}"]`);
  }
  return el;
}

function querySlot(
  container: HTMLElement,
  slot: string,
): HTMLElement | null {
  return queryByAttribute('data-slot', container, slot);
}

function SidebarProbe() {
  const { open, state, isMobile } = useSidebar();
  return (
    <div
      data-testid="probe"
      data-open={String(open)}
      data-state={state}
      data-mobile={String(isMobile)}
    />
  );
}

function renderSidebar(
  props: {
    defaultOpen?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    collapsible?: 'offcanvas' | 'icon' | 'none';
  } = {},
) {
  const {
    defaultOpen,
    open,
    onOpenChange,
    collapsible = 'offcanvas',
  } = props;

  return render(
    <SidebarProvider
      defaultOpen={defaultOpen}
      open={open}
      onOpenChange={onOpenChange}
    >
      <Sidebar collapsible={collapsible}>
        <SidebarHeader>Brand</SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Nav</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive>Home</SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    render={<a href="/docs" />}
                    tooltip="Docs"
                  >
                    Docs
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>Account</SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <SidebarTrigger />
        <SidebarProbe />
      </SidebarInset>
    </SidebarProvider>,
  );
}

describe('Sidebar', () => {
  beforeEach(() => {
    mockedUseIsMobile.mockReturnValue(false);
    Object.defineProperty(document, 'cookie', {
      writable: true,
      value: '',
    });
  });

  it('renders expanded by default with stable slots', () => {
    const { baseElement } = renderSidebar();

    expect(findSlot(baseElement, 'sidebar-wrapper')).toBeTruthy();
    expect(findSlot(baseElement, 'sidebar')).toHaveAttribute(
      'data-state',
      'expanded',
    );
    expect(screen.getByTestId('probe')).toHaveAttribute(
      'data-open',
      'true',
    );
    expect(
      screen.getByRole('button', { name: 'Home' }),
    ).toHaveAttribute('data-active', 'true');
    expect(
      screen.getByRole('button', { name: 'Home' }),
    ).toHaveAttribute('data-slot', 'sidebar-menu-button');
    // Ensure baseElement still exposes the wrapper slot contract.
    expect(findSlot(baseElement, 'sidebar-wrapper')).toBeTruthy();
  });

  it('toggles open state from SidebarTrigger and writes cookie', async () => {
    const user = userEvent.setup();
    renderSidebar();

    await user.click(
      screen.getByRole('button', { name: 'Toggle Sidebar' }),
    );

    expect(screen.getByTestId('probe')).toHaveAttribute(
      'data-open',
      'false',
    );
    expect(document.cookie).toContain('sidebar_state=false');
  });

  it('writes the cookie under cookieName, or none when null', async () => {
    const user = userEvent.setup();
    const { unmount } = render(
      <SidebarProvider cookieName="shell_sidebar">
        <SidebarTrigger />
      </SidebarProvider>,
    );
    await user.click(
      screen.getByRole('button', { name: 'Toggle Sidebar' }),
    );
    expect(document.cookie).toBe(
      'shell_sidebar=false; path=/; max-age=604800',
    );
    unmount();

    document.cookie = '';
    render(
      <SidebarProvider cookieName={null}>
        <SidebarTrigger />
        <SidebarProbe />
      </SidebarProvider>,
    );
    await user.click(
      screen.getByRole('button', { name: 'Toggle Sidebar' }),
    );
    expect(screen.getByTestId('probe')).toHaveAttribute(
      'data-open',
      'false',
    );
    expect(document.cookie).toBe('');
  });

  it('keeps the desktop panel below 768px when isMobile is false', async () => {
    const user = userEvent.setup();
    mockedUseIsMobile.mockReturnValue(true);
    const { baseElement } = render(
      <SidebarProvider isMobile={false}>
        <Sidebar>
          <SidebarContent>Nav</SidebarContent>
        </Sidebar>
        <SidebarTrigger />
        <SidebarProbe />
      </SidebarProvider>,
    );

    await user.click(
      screen.getByRole('button', { name: 'Toggle Sidebar' }),
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(findSlot(baseElement, 'sidebar')).toHaveAttribute(
      'data-state',
      'collapsed',
    );
    expect(screen.getByTestId('probe')).toHaveAttribute(
      'data-mobile',
      'false',
    );
  });

  it('renders SidebarTrigger children and skips toggling when onClick prevents default', async () => {
    const user = userEvent.setup();
    render(
      <SidebarProvider>
        <SidebarTrigger
          aria-label="Quick links"
          onClick={(event) => event.preventDefault()}
        >
          <svg data-testid="custom-icon" />
        </SidebarTrigger>
        <SidebarProbe />
      </SidebarProvider>,
    );

    const trigger = screen.getByRole('button', {
      name: 'Quick links',
    });
    expect(
      within(trigger).getByTestId('custom-icon'),
    ).toBeInTheDocument();
    expect(
      screen.queryByText('Toggle Sidebar'),
    ).not.toBeInTheDocument();

    await user.click(trigger);
    expect(screen.getByTestId('probe')).toHaveAttribute(
      'data-open',
      'true',
    );
  });

  it('renders SidebarTrigger as a VD Button without the default skin', async () => {
    const user = userEvent.setup();
    render(
      <SidebarProvider>
        <SidebarTrigger
          aria-label="Quick links"
          render={<Button variant="ghost" size="icon-md" />}
        />
        <SidebarProbe />
      </SidebarProvider>,
    );

    const trigger = screen.getByRole('button', {
      name: 'Quick links',
    });
    expect(trigger).toHaveAttribute('data-slot', 'sidebar-trigger');
    expect(trigger).toHaveAttribute('data-variant', 'ghost');
    expect(trigger).toHaveAttribute('data-size', 'icon-md');
    expect(trigger).not.toHaveClass('size-7');
    expect(trigger).not.toHaveClass('hover:bg-sidebar-accent');

    await user.click(trigger);
    expect(screen.getByTestId('probe')).toHaveAttribute(
      'data-open',
      'false',
    );
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('renders the floating SidebarTrigger appearance', () => {
    render(
      <SidebarProvider>
        <SidebarTrigger appearance="floating" aria-label="Collapse" />
        <SidebarTrigger aria-label="Default" />
      </SidebarProvider>,
    );

    const floating = screen.getByRole('button', { name: 'Collapse' });
    expect(floating).toHaveAttribute('data-appearance', 'floating');
    expect(floating).toHaveClass('bg-grayscale-600', 'size-7.5');
    expect(floating).not.toHaveClass('size-7');

    const plain = screen.getByRole('button', { name: 'Default' });
    expect(plain).toHaveAttribute('data-appearance', 'default');
    expect(plain).toHaveClass('size-7');
    expect(plain).not.toHaveClass('bg-grayscale-600');
  });

  it('keeps a rendered SidebarTrigger free of the floating skin', () => {
    render(
      <SidebarProvider>
        <SidebarTrigger
          appearance="floating"
          aria-label="Quick links"
          render={<Button variant="ghost" size="icon-md" />}
        />
      </SidebarProvider>,
    );

    expect(
      screen.getByRole('button', { name: 'Quick links' }),
    ).not.toHaveClass('bg-grayscale-600');
  });

  it('renders the cloud appearance on menu and sub-menu buttons', () => {
    render(
      <SidebarProvider>
        <SidebarMenuButton appearance="cloud" isActive>
          Cloud
        </SidebarMenuButton>
        <SidebarMenuButton>Plain</SidebarMenuButton>
        <SidebarMenuSubButton appearance="cloud">
          Cloud sub
        </SidebarMenuSubButton>
        <SidebarMenuSubButton>Plain sub</SidebarMenuSubButton>
      </SidebarProvider>,
    );

    for (const name of ['Cloud', 'Cloud sub']) {
      const button = screen.getByRole('button', { name });
      expect(button).toHaveAttribute('data-appearance', 'cloud');
      expect(button).toHaveClass(
        'text-grayscale-700',
        'hover:bg-grayscale-opacity-200',
        'data-[active=true]:bg-transparent',
        'data-[active=true]:text-primary-500',
      );
      // The cloud look replaces the default fills instead of stacking.
      expect(button).not.toHaveClass(
        'hover:bg-grayscale-200',
        'data-[active=true]:bg-grayscale-200',
      );
    }

    for (const name of ['Plain', 'Plain sub']) {
      const button = screen.getByRole('button', { name });
      expect(button).toHaveAttribute('data-appearance', 'default');
      expect(button).toHaveClass('hover:bg-grayscale-200');
      expect(button).not.toHaveClass('text-grayscale-700');
    }
  });

  it('renders SidebarMenuButton outside a provider', () => {
    render(
      <SidebarMenuButton tooltip="Home">Home</SidebarMenuButton>,
    );

    expect(
      screen.getByRole('button', { name: 'Home' }),
    ).toHaveAttribute('data-slot', 'sidebar-menu-button');
  });

  it('replaces the sidebar root element with render', () => {
    const { baseElement, rerender } = render(
      <SidebarProvider>
        <Sidebar
          collapsible="none"
          render={<aside aria-label="Panel" />}
        >
          <SidebarContent>Nav</SidebarContent>
        </Sidebar>
      </SidebarProvider>,
    );

    const panel = screen.getByRole('complementary', {
      name: 'Panel',
    });
    expect(panel).toHaveAttribute('data-slot', 'sidebar');
    expect(panel).toHaveAttribute('data-collapsible', 'none');

    rerender(
      <SidebarProvider>
        <Sidebar render={<nav aria-label="Main" />}>
          <SidebarContent>Nav</SidebarContent>
        </Sidebar>
      </SidebarProvider>,
    );

    const nav = findSlot(baseElement, 'sidebar');
    expect(nav.tagName).toBe('NAV');
    expect(nav).toHaveAttribute('aria-label', 'Main');
    expect(querySlot(nav, 'sidebar-container')).not.toBeNull();
  });

  it('supports controlled open state', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    renderSidebar({ open: true, onOpenChange });

    await user.click(
      screen.getByRole('button', { name: 'Toggle Sidebar' }),
    );

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('toggles via keyboard shortcut ⌘B / Ctrl+B', async () => {
    const user = userEvent.setup();
    renderSidebar();

    await user.keyboard('{Control>}b{/Control}');

    expect(screen.getByTestId('probe')).toHaveAttribute(
      'data-open',
      'false',
    );
  });

  it('does not toggle ⌘B when the shortcut is disabled', async () => {
    const user = userEvent.setup();
    render(
      <SidebarProvider enableKeyboardShortcut={false}>
        <Sidebar>
          <SidebarContent>Nav</SidebarContent>
        </Sidebar>
        <SidebarInset>
          <SidebarProbe />
        </SidebarInset>
      </SidebarProvider>,
    );

    await user.keyboard('{Control>}b{/Control}');

    expect(screen.getByTestId('probe')).toHaveAttribute(
      'data-open',
      'true',
    );
  });

  it('ignores repeated ⌘B keydown', () => {
    renderSidebar();

    window.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'b',
        ctrlKey: true,
        repeat: true,
        bubbles: true,
      }),
    );

    expect(screen.getByTestId('probe')).toHaveAttribute(
      'data-open',
      'true',
    );
  });

  it('toggles ⌘B while focus is in a form field', async () => {
    const user = userEvent.setup();
    render(
      <SidebarProvider>
        <Sidebar>
          <SidebarContent>Nav</SidebarContent>
        </Sidebar>
        <SidebarInset>
          <label>
            Search
            <input aria-label="Search" />
          </label>
          <SidebarTrigger />
          <SidebarProbe />
        </SidebarInset>
      </SidebarProvider>,
    );

    await user.click(screen.getByRole('textbox', { name: 'Search' }));
    await user.keyboard('{Control>}b{/Control}');

    expect(screen.getByTestId('probe')).toHaveAttribute(
      'data-open',
      'false',
    );
  });

  it('exposes aria-expanded on SidebarTrigger from open state', async () => {
    const user = userEvent.setup();
    renderSidebar();

    const trigger = screen.getByRole('button', {
      name: 'Toggle Sidebar',
    });
    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('merges consumer onClick on SidebarRail with toggle', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <SidebarProvider>
        <Sidebar>
          <SidebarContent>Nav</SidebarContent>
          <SidebarRail onClick={onClick} />
        </Sidebar>
        <SidebarInset>
          <SidebarProbe />
        </SidebarInset>
      </SidebarProvider>,
    );

    const rail = findSlot(document.body, 'sidebar-rail');
    await user.click(rail);

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('probe')).toHaveAttribute(
      'data-open',
      'false',
    );
  });

  it('renders SidebarMenuSubButton as a button by default', () => {
    render(
      <SidebarProvider>
        <Sidebar>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton>
                      Nested
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
      </SidebarProvider>,
    );

    const nested = screen.getByRole('button', { name: 'Nested' });
    expect(nested).toHaveAttribute(
      'data-slot',
      'sidebar-menu-sub-button',
    );
  });

  it('renders SidebarMenuSubButton as a link when render is an anchor', () => {
    render(
      <SidebarProvider>
        <Sidebar>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      render={<a href="/nested" />}
                    >
                      Nested link
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
      </SidebarProvider>,
    );

    const link = screen.getByRole('link', { name: 'Nested link' });
    expect(link).toHaveAttribute('href', '/nested');
    expect(link).toHaveAttribute(
      'data-slot',
      'sidebar-menu-sub-button',
    );
  });

  it('throws when useSidebar is used outside the provider', () => {
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation(() => undefined);

    expect(() => render(<SidebarProbe />)).toThrow(
      /useSidebar must be used within a SidebarProvider/,
    );

    consoleError.mockRestore();
  });

  it('renders a non-collapsible sidebar without gap machinery', () => {
    const { baseElement } = renderSidebar({ collapsible: 'none' });

    expect(querySlot(baseElement, 'sidebar-gap')).toBeNull();
    const panel = findSlot(baseElement, 'sidebar');
    expect(panel).toHaveAttribute('data-side', 'left');
    expect(panel).toHaveAttribute('data-variant', 'sidebar');
    expect(panel).toHaveAttribute('data-collapsible', 'none');
    expect(querySlot(panel, 'sidebar-inner')).not.toBeNull();
  });

  it('marks a right sidebar with the matching side attribute', () => {
    const { baseElement } = render(
      <SidebarProvider>
        <Sidebar side="right">
          <SidebarContent>Nav</SidebarContent>
        </Sidebar>
        <SidebarInset />
      </SidebarProvider>,
    );

    const panel = findSlot(baseElement, 'sidebar');
    expect(panel).toHaveAttribute('data-side', 'right');
  });

  it('does not mount mobile sheet content while closed', () => {
    mockedUseIsMobile.mockReturnValue(true);
    renderSidebar({ defaultOpen: true });

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByTestId('probe')).toHaveAttribute(
      'data-mobile',
      'true',
    );
  });

  it('opens mobile sheet from trigger', async () => {
    const user = userEvent.setup();
    mockedUseIsMobile.mockReturnValue(true);
    renderSidebar();

    await user.click(
      screen.getByRole('button', { name: 'Toggle Sidebar' }),
    );

    const dialog = await screen.findByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText('Home')).toBeInTheDocument();
    expect(dialog).toHaveAttribute('data-mobile', 'true');
    expect(dialog).toHaveAttribute('data-side', 'left');
    expect(dialog).toHaveAttribute('data-variant', 'sidebar');
  });

  it('composes SidebarMenuButton tooltip with DropdownMenuTrigger', async () => {
    const user = userEvent.setup();
    render(
      <SidebarProvider>
        <Sidebar>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <SidebarMenuButton size="lg" tooltip="Ray" />
                    }
                  >
                    Account
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem>Profile</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
      </SidebarProvider>,
    );

    const trigger = screen.getByRole('button', { name: 'Account' });
    expect(trigger).toHaveAttribute('data-sidebar', 'menu-button');
    expect(trigger).toHaveAttribute('data-size', 'lg');
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');

    await user.click(trigger);
    expect(
      await screen.findByRole('menuitem', { name: 'Profile' }),
    ).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(trigger).toHaveAttribute('data-popup-open');
    expect(trigger).toHaveClass(
      'aria-[haspopup=menu]:aria-expanded:bg-grayscale-200',
    );
    expect(trigger).not.toHaveClass(
      'data-popup-open:bg-grayscale-200',
    );
  });

  it('keeps the dropdown closed when only its sidebar button tooltip opens', async () => {
    const user = userEvent.setup();
    render(
      <SidebarProvider defaultOpen={false}>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<SidebarMenuButton tooltip="Account details" />}
          >
            Account
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Profile</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarProvider>,
    );

    const trigger = screen.getByRole('button', { name: 'Account' });
    await user.hover(trigger);

    await waitFor(() => {
      expect(
        querySlot(document.body, 'tooltip-content'),
      ).toHaveTextContent('Account details');
    });
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
    expect(trigger).toHaveAttribute('data-popup-open');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(trigger).toHaveClass('hover:bg-grayscale-200');
    expect(trigger).not.toHaveClass(
      'aria-[haspopup=menu]:data-popup-open:bg-grayscale-200',
    );
  });

  it('does not apply the menu popup-open style when only its tooltip opens', async () => {
    const user = userEvent.setup();
    render(
      <SidebarProvider defaultOpen={false}>
        <SidebarMenuButton tooltip="Inbox">Inbox</SidebarMenuButton>
      </SidebarProvider>,
    );

    const trigger = screen.getByRole('button', { name: 'Inbox' });
    await user.hover(trigger);

    await waitFor(() => {
      expect(
        querySlot(document.body, 'tooltip-content'),
      ).toHaveTextContent('Inbox');
    });
    expect(trigger).toHaveAttribute('data-popup-open');
    expect(trigger).not.toHaveAttribute('aria-haspopup');
    expect(trigger).not.toHaveClass(
      'data-popup-open:bg-grayscale-200',
    );
  });

  it('keeps collapsible triggers separate from popup-open state', async () => {
    const user = userEvent.setup();
    render(
      <Collapsible>
        <CollapsibleTrigger>Projects</CollapsibleTrigger>
        <CollapsibleContent>Current projects</CollapsibleContent>
      </Collapsible>,
    );

    const trigger = screen.getByRole('button', { name: 'Projects' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).not.toHaveAttribute('aria-controls');
    expect(trigger).not.toHaveAttribute('aria-haspopup');
    expect(trigger).not.toHaveAttribute('data-popup-open');

    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(trigger).toHaveAttribute('data-panel-open');
    expect(trigger).not.toHaveAttribute('data-popup-open');
  });

  it('exposes menu popup attributes on submenu triggers', async () => {
    const user = userEvent.setup();
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Top level</DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>More</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>Profile</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Actions' }));
    const submenuTrigger = await screen.findByRole('menuitem', {
      name: 'More',
    });
    expect(submenuTrigger).toHaveAttribute('aria-haspopup', 'menu');
    expect(submenuTrigger).toHaveAttribute('aria-expanded', 'false');

    await user.hover(submenuTrigger);
    expect(
      await screen.findByRole('menuitem', { name: 'Profile' }),
    ).toBeInTheDocument();
    expect(submenuTrigger).toHaveAttribute('aria-expanded', 'true');
    expect(submenuTrigger).toHaveAttribute('data-popup-open');
  });

  it('forwards skin className/style to the mobile sheet panel', async () => {
    const user = userEvent.setup();
    mockedUseIsMobile.mockReturnValue(true);

    render(
      <SidebarProvider>
        <Sidebar
          className="skin-panel"
          style={
            { '--skin-image': 'url(cloud.jpg)' } as CSSProperties
          }
        >
          <SidebarContent>Nav</SidebarContent>
        </Sidebar>
        <SidebarInset>
          <SidebarTrigger />
        </SidebarInset>
      </SidebarProvider>,
    );

    await user.click(
      screen.getByRole('button', { name: 'Toggle Sidebar' }),
    );

    const dialog = await screen.findByRole('dialog');
    expect(dialog).toHaveClass('skin-panel');
    expect(dialog.style.getPropertyValue('--skin-image')).toBe(
      'url(cloud.jpg)',
    );
    // Skin selectors targeting the inner surface must resolve on mobile too.
    expect(querySlot(dialog, 'sidebar-inner')).not.toBeNull();
  });

  it('supports render prop on menu button', () => {
    renderSidebar();
    const link = screen.getByRole('link', { name: 'Docs' });
    expect(link).toHaveAttribute('href', '/docs');
    expect(link).toHaveAttribute('data-slot', 'sidebar-menu-button');
  });
});
