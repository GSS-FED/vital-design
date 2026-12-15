'use client';

import {
  Sidebar,
  SidebarFooter,
  SidebarHeader,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from '@/components/sidebar/Sidebar';
import { cloudImage } from '@/lib/cloud-image';
import { cn } from '@/lib/utils';
import { type ComponentProps, type Ref } from 'react';

// The parts every cloud sidebar block shares: the frosted panel, the
// header and footer shells, the collapse tab, and the menu item with the
// active edge rail. Each block keeps its own brand, nav, and sample data.

function FrostLayer() {
  return (
    <div
      aria-hidden
      data-slot="sidebar-cloud-frost"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden group-data-[variant=floating]:rounded-lg before:absolute before:inset-0 before:origin-center before:bg-cover before:bg-center before:bg-no-repeat before:[background-image:var(--cloud-bg-image)] before:blur-md before:content-[''] after:absolute after:inset-0 after:bg-white/80 after:content-[''] group-data-[variant=sidebar]:after:shadow-[inset_-8px_0_16px_-8px_rgba(35,35,50,0.12)]"
    />
  );
}

/**
 * Desktop collapse control — bullet on the panel’s free edge.
 * Hidden on mobile (sheet is opened from the consumer inset trigger).
 */
function CollapseControl({
  className,
  ...props
}: ComponentProps<typeof SidebarTrigger>) {
  const { isMobile } = useSidebar();
  if (isMobile) return null;

  return (
    <SidebarTrigger
      appearance="floating"
      className={className}
      {...props}
    />
  );
}

export type CloudSidebarFrameProps = Omit<
  ComponentProps<typeof Sidebar>,
  'ref'
> & {
  ref?: Ref<HTMLDivElement>;
};

/** The transparent Sidebar with the frosted photo behind its content. */
function CloudSidebarFrame({
  className,
  style,
  ref,
  children,
  ...props
}: CloudSidebarFrameProps) {
  return (
    <Sidebar
      ref={ref}
      className={cn(
        '[--sidebar:transparent]',
        'bg-transparent',
        'border-r-0 group-data-[side=left]:border-r-0 group-data-[side=right]:border-l-0',
        '**:data-[slot=sidebar-inner]:relative',
        '**:data-[slot=sidebar-inner]:isolate',
        'group-data-[variant=floating]:**:data-[slot=sidebar-inner]:overflow-hidden',
        'group-data-[variant=inset]:**:data-[slot=sidebar-inner]:overflow-hidden',
        'group-data-[variant=floating]:**:data-[slot=sidebar-inner]:border-0',
        '[&_[data-slot=sidebar-inner]>:not([data-slot=sidebar-trigger]):not([data-slot=sidebar-cloud-frost]):not([data-cloud-footer-dock])]:relative',
        '[&_[data-slot=sidebar-inner]>:not([data-slot=sidebar-trigger]):not([data-slot=sidebar-cloud-frost]):not([data-cloud-footer-dock])]:z-1',
        className,
      )}
      style={{
        ['--cloud-bg-image' as string]: `url(${cloudImage})`,
        ['--sidebar-width-icon' as string]: '56px',
        ...style,
      }}
      {...props}
    >
      <FrostLayer />
      {children}
    </Sidebar>
  );
}

/** Header shell: brand and actions go in as children. */
function CloudSidebarHeader({
  className,
  ...props
}: ComponentProps<typeof SidebarHeader>) {
  return (
    <SidebarHeader
      className={cn(
        'gap-4 p-4 group-data-[collapsible=icon]:p-3!',
        className,
      )}
      {...props}
    />
  );
}

/**
 * Footer dock with the collapse tab. Without children the tab sits near
 * the bottom of the panel; with children (an account menu, for example)
 * they go in a tinted SidebarFooter and the tab sits just above it.
 */
function CloudSidebarFooter({
  className,
  children,
  ...props
}: ComponentProps<typeof SidebarFooter>) {
  const empty = children == null || children === false;
  return (
    <div data-cloud-footer-dock="" className="relative z-1 shrink-0">
      <CollapseControl
        className={
          empty ? 'absolute bottom-4' : 'absolute bottom-full'
        }
      />
      {empty ? null : (
        <SidebarFooter
          data-cloud-sidebar-footer=""
          className={cn(
            'bg-primary-700/5',
            'group-data-[variant=floating]:rounded-b-lg',
            className,
          )}
          {...props}
        >
          {children}
        </SidebarFooter>
      )}
    </div>
  );
}

/** Menu item with the primary edge rail beside the active button. */
function CloudSidebarMenuItem({
  className,
  ...props
}: ComponentProps<typeof SidebarMenuItem>) {
  return (
    <SidebarMenuItem
      className={cn(
        'relative',
        'group-data-[state=expanded]:group-data-[side=left]:-ml-3',
        'group-data-[state=expanded]:group-data-[side=left]:pl-3',
        'group-data-[state=expanded]:group-data-[side=right]:-mr-3',
        'group-data-[state=expanded]:group-data-[side=right]:pr-3',
        'before:pointer-events-none before:absolute before:top-1/2 before:z-10',
        'group-data-[side=left]:before:left-0',
        'group-data-[side=right]:before:right-0 group-data-[side=right]:before:left-auto',
        "before:hidden before:h-5 before:w-1 before:-translate-y-1/2 before:bg-primary-500 before:content-['']",
        'has-[[data-sidebar=menu-button][data-active=true]]:before:block',
        'group-data-[collapsible=icon]:before:hidden!',
        className,
      )}
      {...props}
    />
  );
}

export {
  CloudSidebarFooter,
  CloudSidebarFrame,
  CloudSidebarHeader,
  CloudSidebarMenuItem,
};
