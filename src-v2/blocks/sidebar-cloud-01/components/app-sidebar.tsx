'use client';

import {
  CloudSidebarFooter,
  CloudSidebarFrame,
  type CloudSidebarFrameProps,
  CloudSidebarHeader,
  CloudSidebarMenuItem,
} from '@/blocks/sidebar-cloud/components/cloud-sidebar';
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  useSidebar,
} from '@/components/sidebar/Sidebar';
import { CalendarDaysIcon } from '@/icons/CalendarDaysIcon';
import { CheckIcon } from '@/icons/CheckIcon';
import { FlagIcon } from '@/icons/FlagIcon';
import { MagnifyingGlassIcon } from '@/icons/MagnifyingGlassIcon';
import { PanelLeftIcon } from '@/icons/PanelLeftIcon';
import { UserIcon } from '@/icons/UserIcon';
import { cn } from '@/lib/utils';
import { type ReactNode } from 'react';

const data = {
  logos: {
    expanded: '/images/vital-logo-text-h.svg',
    collapsed: '/images/vital-logo.svg',
  },
  navMain: [
    {
      items: [
        {
          title: 'Dashboard',
          icon: <PanelLeftIcon />,
          isActive: true,
        },
        { title: 'Inbox', icon: <MagnifyingGlassIcon /> },
        { title: 'Calendar', icon: <CalendarDaysIcon /> },
        { title: 'Approvals', icon: <CheckIcon /> },
      ],
    },
    {
      label: 'Workspace',
      items: [
        { title: 'Projects', icon: <FlagIcon /> },
        { title: 'Clients', icon: <UserIcon /> },
        { title: 'Reports', icon: <FlagIcon /> },
      ],
    },
  ] as {
    label?: string;
    items: {
      title: string;
      icon?: ReactNode;
      isActive?: boolean;
    }[];
  }[],
};

function DefaultBrand() {
  const { state, isMobile } = useSidebar();
  const collapsed = !isMobile && state === 'collapsed';
  const src = collapsed ? data.logos.collapsed : data.logos.expanded;

  return (
    <div
      className={cn(
        'flex items-center',
        'group-data-[collapsible=icon]:size-8',
        'group-data-[collapsible=icon]:shrink-0',
        'group-data-[collapsible=icon]:justify-center',
      )}
    >
      {collapsed ? (
        <img
          src={src}
          alt="Brand"
          className="size-8 shrink-0 object-contain"
        />
      ) : (
        <img
          src={src}
          alt="Brand"
          className="h-7 max-h-7 w-auto object-contain object-left"
        />
      )}
    </div>
  );
}

function NavMain() {
  return (
    <>
      {data.navMain.map((group) => (
        <SidebarGroup
          key={group.label ?? group.items[0]?.title}
          className="px-3 py-2 group-data-[collapsible=icon]:p-3!"
        >
          {group.label ? (
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
          ) : null}
          <SidebarGroupContent>
            <SidebarMenu>
              {group.items.map((item) => (
                <CloudSidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    appearance="cloud"
                    isActive={item.isActive}
                    tooltip={item.title}
                  >
                    {item.icon}
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </CloudSidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      ))}
    </>
  );
}

export const CloudSidebar = function CloudSidebar(
  props: CloudSidebarFrameProps,
) {
  return (
    <CloudSidebarFrame {...props}>
      <CloudSidebarHeader>
        <DefaultBrand />
      </CloudSidebarHeader>
      <SidebarContent>
        <NavMain />
      </SidebarContent>
      <CloudSidebarFooter />
    </CloudSidebarFrame>
  );
};
