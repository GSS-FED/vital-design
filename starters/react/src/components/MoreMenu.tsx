import { Button } from '@/components/button/Button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/dropdown-menu/DropdownMenu';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/tooltip/Tooltip';
import { EllipsisIcon } from '@/icons/EllipsisIcon';
import type { ReactNode } from 'react';

/**
 * 「⋯ 更多」按鈕＋選單（vd-rules/components/button.md：Icon Button 一定要有 aria-label 與 Tooltip）。
 * 表格列尾用 size="md"＋variant="text"；頁首用 size="lg"＋variant="default"。
 * 危險動作放在選單最後，前面加 DropdownMenuSeparator，並用 `variant="destructive"`。
 */
export function MoreMenu({
  label,
  size = 'md',
  variant = 'text',
  children,
}: {
  label: string;
  size?: 'md' | 'lg';
  variant?: 'text' | 'default';
  children: ReactNode;
}) {
  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger
          render={
            <DropdownMenuTrigger
              render={
                <Button
                  type="button"
                  aria-label={label}
                  variant={variant}
                  theme="default"
                  size={size === 'lg' ? 'icon-lg' : 'icon-md'}
                />
              }
            />
          }
        >
          <EllipsisIcon />
        </TooltipTrigger>
        <TooltipContent>{label}</TooltipContent>
      </Tooltip>
      <DropdownMenuContent align="end">
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
