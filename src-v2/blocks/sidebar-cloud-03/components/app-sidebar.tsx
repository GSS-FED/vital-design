'use client';

import {
  CloudSidebarFooter,
  CloudSidebarFrame,
  type CloudSidebarFrameProps,
  CloudSidebarHeader,
  CloudSidebarMenuItem,
} from '@/blocks/sidebar-cloud/components/cloud-sidebar';
import { Button } from '@/components/button/Button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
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
  useSidebar,
} from '@/components/sidebar/Sidebar';
import { CalendarDaysIcon } from '@/icons/CalendarDaysIcon';
import { CheckIcon } from '@/icons/CheckIcon';
import { EllipsisIcon } from '@/icons/EllipsisIcon';
import { FlagIcon } from '@/icons/FlagIcon';
import { MagnifyingGlassIcon } from '@/icons/MagnifyingGlassIcon';
import { PanelLeftIcon } from '@/icons/PanelLeftIcon';
import { PlusIcon } from '@/icons/PlusIcon';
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
        {
          title: 'Projects',
          icon: <FlagIcon />,
          items: [
            { title: 'In progress' },
            { title: 'Completed' },
            { title: 'Archived' },
          ],
        },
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
      items?: { title: string; isActive?: boolean }[];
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

function AddButton() {
  const { isMobile, state } = useSidebar();
  const iconOnly = !isMobile && state === 'collapsed';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            theme="primary"
            size={iconOnly ? 'icon-lg' : 'lg'}
            aria-label="Add"
            className={cn(
              'w-full min-w-0 rounded-(--radius-sm)',
              iconOnly
                ? 'size-8 p-0! justify-center [&_[data-icon]]:m-0'
                : 'h-9',
            )}
          />
        }
      >
        <PlusIcon data-icon={iconOnly ? true : 'inline-start'} />
        {iconOnly ? null : 'Add'}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="right"
        align="start"
        sideOffset={iconOnly ? 22 : 26}
      >
        <DropdownMenuItem>New project</DropdownMenuItem>
        <DropdownMenuItem>New client</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>New task</DropdownMenuItem>
        <DropdownMenuItem>Invite member</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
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
                  {item.items && item.items.length > 0 ? (
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <SidebarMenuButton
                            appearance="cloud"
                            isActive={item.isActive}
                            tooltip={item.title}
                          />
                        }
                      >
                        {item.icon}
                        <span>{item.title}</span>
                        <span className="ml-auto shrink-0 group-data-[collapsible=icon]:hidden">
                          <EllipsisIcon className="size-5 text-grayscale-700" />
                        </span>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        side="right"
                        align="start"
                        sideOffset={22}
                      >
                        {item.items.map((sub) => (
                          <DropdownMenuItem key={sub.title}>
                            {sub.title}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  ) : (
                    <SidebarMenuButton
                      appearance="cloud"
                      isActive={item.isActive}
                      tooltip={item.title}
                    >
                      {item.icon}
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  )}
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
        <AddButton />
      </CloudSidebarHeader>
      <SidebarContent>
        <NavMain />
      </SidebarContent>
      <CloudSidebarFooter />
    </CloudSidebarFrame>
  );
};
