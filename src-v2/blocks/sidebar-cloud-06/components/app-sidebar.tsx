'use client';

import {
  CloudSidebarFooter,
  CloudSidebarFrame,
  type CloudSidebarFrameProps,
  CloudSidebarHeader,
  CloudSidebarMenuItem,
} from '@/blocks/sidebar-cloud/components/cloud-sidebar';
import { Avatar } from '@/components/avatar/Avatar';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/collapsible/Collapsible';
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
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from '@/components/sidebar/Sidebar';
import { AngleRightIcon } from '@/icons/AngleRightIcon';
import { CalendarDaysIcon } from '@/icons/CalendarDaysIcon';
import { CheckIcon } from '@/icons/CheckIcon';
import { FlagIcon } from '@/icons/FlagIcon';
import { MagnifyingGlassIcon } from '@/icons/MagnifyingGlassIcon';
import { PanelLeftIcon } from '@/icons/PanelLeftIcon';
import { UserIcon } from '@/icons/UserIcon';
import { cn } from '@/lib/utils';
import { type ReactNode } from 'react';

/** Sample data — logos/avatar are public URLs; frost photo is imported. */
const data = {
  logos: {
    expanded: '/images/vital-logo-text-h.svg',
    collapsed: '/images/vital-logo.svg',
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
              {group.items.map((item) => {
                const submenuItems = item.items ?? [];
                const hasSubmenu = submenuItems.length > 0;

                return (
                  <CloudSidebarMenuItem key={item.title}>
                    {hasSubmenu ? (
                      <Collapsible defaultOpen>
                        <CollapsibleTrigger
                          render={
                            <SidebarMenuButton
                              appearance="cloud"
                              isActive={item.isActive}
                              tooltip={item.title}
                              className="[&[data-panel-open]_[data-icon]]:rotate-90"
                            />
                          }
                        >
                          {item.icon}
                          <span>{item.title}</span>
                          <span className="ml-auto shrink-0 group-data-[collapsible=icon]:hidden">
                            <AngleRightIcon
                              data-icon="inline-end"
                              className="size-3 text-grayscale-700 transition-transform duration-150"
                            />
                          </span>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenuSub>
                            {submenuItems.map((sub) => (
                              <SidebarMenuSubItem key={sub.title}>
                                <SidebarMenuSubButton
                                  appearance="cloud"
                                  isActive={sub.isActive}
                                >
                                  {sub.title}
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </Collapsible>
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
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      ))}
    </>
  );
}

/**
 * Cloud product sidebar. Sample nav/brand/footer live in this file so
 * `<CloudSidebar />` matches the docs preview. Frost photo is imported and shipped.
 */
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
      <CloudSidebarFooter>
        <NavUser />
      </CloudSidebarFooter>
    </CloudSidebarFrame>
  );
};
