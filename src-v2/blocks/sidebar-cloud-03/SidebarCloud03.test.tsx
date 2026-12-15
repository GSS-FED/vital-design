import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/sidebar/Sidebar';
import { useIsMobile } from '@/hooks/useIsMobile';
import { cloudImage } from '@/lib/cloud-image';
import '@testing-library/jest-dom/vitest';
import {
  queryAllByAttribute,
  queryByAttribute,
  render,
  screen,
  within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { CSSProperties, ComponentProps, ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CloudSidebar } from './components/app-sidebar';

vi.mock('@/hooks/useIsMobile', () => ({
  useIsMobile: vi.fn(() => false),
}));

const mockedUseIsMobile = vi.mocked(useIsMobile);

function renderCloud(
  options: {
    sidebar?: ComponentProps<typeof CloudSidebar>;
    inset?: ReactNode;
    defaultOpen?: boolean;
  } = {},
) {
  const { sidebar, inset, defaultOpen = true } = options;

  return render(
    <SidebarProvider
      defaultOpen={defaultOpen}
      style={
        {
          '--sidebar-width': '180px',
          '--sidebar-width-icon': '56px',
        } as CSSProperties
      }
    >
      <CloudSidebar {...sidebar} />
      {inset ? (
        <SidebarInset className="bg-background">{inset}</SidebarInset>
      ) : null}
    </SidebarProvider>,
  );
}

function getCloudCollapseTrigger() {
  const dock = queryByAttribute(
    'data-cloud-footer-dock',
    document.body,
    '',
  );

  return dock
    ? within(dock).queryByRole('button', {
        name: 'Toggle Sidebar',
      })
    : null;
}

function querySlot(container: HTMLElement, slot: string) {
  return queryAllByAttribute('data-slot', container, slot)[0] ?? null;
}

describe('CloudSidebar 03', () => {
  beforeEach(() => {
    mockedUseIsMobile.mockReturnValue(false);
  });

  it('renders brand, Add, and nav without Overview label or footer', () => {
    renderCloud();

    expect(screen.getByAltText('Brand')).toHaveAttribute(
      'src',
      '/images/vital-logo-text-h.svg',
    );
    expect(
      screen.getByRole('button', { name: 'Add' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Dashboard' }),
    ).toHaveAttribute('data-active', 'true');
    expect(screen.queryByText('Overview')).not.toBeInTheDocument();
    expect(screen.getByText('Workspace')).toBeInTheDocument();
    expect(screen.queryByText('Ray')).not.toBeInTheDocument();
    expect(screen.queryByText('In progress')).not.toBeInTheDocument();
    expect(querySlot(document.body, 'sidebar-footer')).toBeNull();
  });

  it('opens an add menu from the header Add button', async () => {
    const user = userEvent.setup();
    renderCloud();

    await user.click(screen.getByRole('button', { name: 'Add' }));

    expect(
      await screen.findByRole('menuitem', { name: 'New project' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('menuitem', { name: 'New client' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('menuitem', { name: 'New task' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('menuitem', { name: 'Invite member' }),
    ).toBeInTheDocument();
  });

  it('keeps an icon-only Add button when the sidebar is icon-collapsed', () => {
    renderCloud({
      defaultOpen: false,
      sidebar: { collapsible: 'icon' },
    });

    const add = screen.getByRole('button', { name: 'Add' });
    expect(add).toBeInTheDocument();
    expect(add).toHaveAttribute('data-size', 'icon-lg');
    expect(
      queryByAttribute('data-icon', add, 'inline-start'),
    ).toBeNull();
  });

  it('uses the brand mark when collapsed', () => {
    renderCloud({
      defaultOpen: false,
      sidebar: { collapsible: 'icon' },
    });

    const brand = screen.getByAltText('Brand');
    expect(brand).toHaveAttribute('src', '/images/vital-logo.svg');
    expect(
      screen.getByRole('button', { name: 'Dashboard' }),
    ).toHaveAttribute('data-active', 'true');
  });

  it('opens nested items in a dropdown instead of an inline submenu', async () => {
    const user = userEvent.setup();
    renderCloud();

    await user.click(
      screen.getByRole('button', { name: 'Projects' }),
    );

    const trigger = screen.getByRole('button', { name: 'Projects' });
    expect(
      await screen.findByRole('menuitem', { name: 'In progress' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('menuitem', { name: 'Completed' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('menuitem', { name: 'Archived' }),
    ).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
    expect(trigger).toHaveAttribute('data-popup-open');
    expect(trigger).toHaveClass(
      'aria-[haspopup=menu]:data-popup-open:bg-grayscale-opacity-200',
    );
    expect(trigger).not.toHaveClass(
      'aria-[haspopup=menu]:data-popup-open:bg-grayscale-200',
    );
  });

  it('mounts the cloud frost layer and imported background image', () => {
    const { baseElement } = renderCloud({
      sidebar: { variant: 'floating' },
    });

    const panel = querySlot(baseElement, 'sidebar-container');
    const frost = querySlot(baseElement, 'sidebar-cloud-frost');

    expect(panel).not.toBeNull();
    expect(frost).toBeInTheDocument();
    expect(panel?.style.getPropertyValue('--cloud-bg-image')).toBe(
      `url(${cloudImage})`,
    );
  });

  it('renders the desktop collapse control in the footer dock', () => {
    renderCloud();

    expect(getCloudCollapseTrigger()).toBeInTheDocument();
  });

  it('hides the docked desktop collapse control on mobile', () => {
    mockedUseIsMobile.mockReturnValue(true);
    renderCloud({
      inset: (
        <>
          <header>
            <SidebarTrigger />
          </header>
          <div>Main content</div>
        </>
      ),
    });

    expect(
      within(screen.getByRole('main')).getByRole('button', {
        name: 'Toggle Sidebar',
      }),
    ).toBeInTheDocument();
    expect(getCloudCollapseTrigger()).toBeNull();
  });
});
