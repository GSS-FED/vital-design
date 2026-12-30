'use client';

import {
  CloudSidebarFooter,
  CloudSidebarFrame,
  type CloudSidebarFrameProps,
  CloudSidebarHeader,
  CloudSidebarMenuItem,
} from '@/blocks/sidebar-cloud/components/cloud-sidebar';
import { Avatar } from '@/components/avatar/Avatar';
import { Badge } from '@/components/badge/Badge';
import { Button } from '@/components/button/Button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/dropdown-menu/DropdownMenu';
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/sidebar/Sidebar';
import { BellIcon } from '@/icons/BellIcon';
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
    mark: '/images/vital-logo.svg',
  },
  user: {
    name: 'Ray',
    avatar: '/images/ray.jpg',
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
  return (
    <div className="flex size-8 shrink-0 items-center justify-center">
      <img
        src={data.logos.mark}
        alt="Brand"
        className="size-8 shrink-0 object-contain object-left"
      />
    </div>
  );
}

const headerActionButtonClass = cn(
  'size-8 overflow-visible rounded-md p-0! [&_[data-icon]]:size-5!',
  'hover:not-disabled:not-data-[disabled]:before:bg-grayscale-opacity-200',
  'hover:not-disabled:not-data-[disabled]:text-grayscale-700',
);

function HeaderActions() {
  return (
    <div
      role="group"
      aria-label="Header actions"
      className="ml-auto flex items-center gap-1 group-data-[collapsible=icon]:hidden"
    >
      <Button
        variant="ghost"
        size="icon-md"
        aria-label="Search"
        theme="default"
        className={headerActionButtonClass}
      >
        <MagnifyingGlassIcon data-icon />
      </Button>
      <Button
        variant="ghost"
        size="icon-md"
        aria-label="Notifications"
        theme="default"
        className={headerActionButtonClass}
      >
        <BellIcon data-icon className="relative" />
        <Badge
          size="md"
          type="number"
          variant="primary"
          className="pointer-events-none absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 z-2"
        >
          3
        </Badge>
      </Button>
    </div>
  );
}

function NavUser() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton
                size="lg"
                tooltip={data.user.name}
                className={cn(
                  'transition-[color,background-color,fill,stroke]',
                  '[transition-duration:var(--motion-duration-fast)]',
                  'ease-(--motion-easing-in)',
                  'hover:bg-[color-mix(in_srgb,var(--primary-700)_10%,transparent)]!',
                  'active:bg-[color-mix(in_srgb,var(--primary-700)_10%,transparent)]!',
                  'aria-[haspopup=menu]:aria-expanded:bg-[color-mix(in_srgb,var(--primary-700)_10%,transparent)]',
                  'data-[state=open]:bg-[color-mix(in_srgb,var(--primary-700)_10%,transparent)]!',
                )}
              />
            }
          >
            <Avatar
              name={data.user.name}
              src={data.user.avatar}
              size="sm"
              className="size-8 shrink-0"
            />
            <span>{data.user.name}</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side="right"
            align="end"
            sideOffset={22}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel>{data.user.name}</DropdownMenuLabel>
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Account settings</DropdownMenuItem>
              <DropdownMenuItem>Preferences</DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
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
      <CloudSidebarHeader className="flex-row items-center gap-2 group-data-[collapsible=icon]:justify-center">
        <DefaultBrand />
        <HeaderActions />
      </CloudSidebarHeader>
      <SidebarContent>
        <NavMain />
      </SidebarContent>
      <CloudSidebarFooter>
        <NavUser />
      </CloudSidebarFooter>
    </CloudSidebarFrame>
  );
};
