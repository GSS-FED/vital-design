import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/dropdown-menu/DropdownMenu';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/tooltip/Tooltip';
import { AngleDownIcon } from '@/icons/AngleDownIcon';
import { XmarkIcon } from '@/icons/XmarkIcon';
import { cn } from '@/lib/utils';
import { type ReactNode, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

const MAX_ACTIONS = 5;

export type BulkAction = {
  id: string;
  label: string;
  icon?: ReactNode;
  destructive?: boolean;
  onClick: () => void;
};

/**
 * 底部浮動選取列（vd-rules/patterns/bulk-actions.md selection-bar）。
 * 樣式照 VD data-table block 的 SelectionBar（它只支援「刪除」一個動作，所以另寫）。
 * VD 沒有，待補：SelectionBar 開放 actions。
 * 位置：用 portal 放進 AppShell 的 #app-bottom-slot，固定在內容區可視範圍底部置中、距底 12px，不跟著表格高度跑。
 * 內容：已選擇 N 筆 → 全選 M 筆 → 動作 → 分隔線 → ✕
 */
export function BulkSelectionBar({
  selectedCount,
  totalCount,
  actions,
  onSelectAll,
  onClear,
}: {
  selectedCount: number;
  totalCount: number;
  actions: BulkAction[];
  onSelectAll: () => void;
  onClear: () => void;
}) {
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  useEffect(
    () => setSlot(document.getElementById('app-bottom-slot')),
    [],
  );
  if (selectedCount === 0 || !slot) return null;
  // 最多 5 個動作；超過 5 個時顯示前 4 個，其餘收進「更多 ▾」（2026-11-24 設計會議）
  const visible =
    actions.length > MAX_ACTIONS
      ? actions.slice(0, MAX_ACTIONS - 1)
      : actions;
  const overflow =
    actions.length > MAX_ACTIONS
      ? actions.slice(MAX_ACTIONS - 1)
      : [];
  const actionClass =
    'inline-flex cursor-pointer items-center gap-1 rounded-sm font-medium hover:underline focus-visible:shadow-focus-primary focus-visible:outline-none';

  return createPortal(
    <div data-slot="bulk-selection-bar" className="contents">
      <div
        role="toolbar"
        aria-label="已選取的報修單"
        className="pointer-events-auto flex items-center gap-10 rounded-lg bg-grayscale-opacity-900/85 py-3 pr-4 pl-6 text-body whitespace-nowrap text-background shadow-emphasis backdrop-blur-[4px] motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom"
      >
        <div className="flex items-center gap-4">
          <span role="status">
            已選擇{' '}
            <span className="font-medium text-info-400">
              {selectedCount}
            </span>{' '}
            筆
          </span>
          {selectedCount < totalCount ? (
            <button
              type="button"
              onClick={onSelectAll}
              className={cn(actionClass, 'text-info-400')}
            >
              全選 {totalCount} 筆
            </button>
          ) : null}
        </div>
        <div className="flex items-center gap-6">
          {visible.map((action) => (
            <button
              key={action.id}
              type="button"
              onClick={action.onClick}
              className={cn(
                actionClass,
                action.destructive
                  ? 'text-destructive-400'
                  : 'text-background',
              )}
            >
              {action.icon}
              {action.label}
            </button>
          ))}
          {overflow.length > 0 ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button
                    type="button"
                    className={cn(actionClass, 'text-background')}
                  />
                }
              >
                更多
                <AngleDownIcon className="size-3.5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side="top"
                align="end"
                sideOffset={12}
              >
                {overflow.map((action) => (
                  <DropdownMenuItem
                    key={action.id}
                    onClick={action.onClick}
                    variant={
                      action.destructive ? 'destructive' : 'default'
                    }
                  >
                    {action.icon}
                    {action.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : null}
          <span className="flex items-center border-l border-background/25 pl-4">
            <Tooltip>
              <TooltipTrigger
                render={
                  <button
                    type="button"
                    aria-label="取消選取"
                    onClick={onClear}
                    className="flex size-5 cursor-pointer items-center justify-center rounded-sm text-current/85 hover:text-current focus-visible:shadow-focus-primary focus-visible:outline-none"
                  />
                }
              >
                <XmarkIcon className="size-5" />
              </TooltipTrigger>
              <TooltipContent>取消選取</TooltipContent>
            </Tooltip>
          </span>
        </div>
      </div>
    </div>,
    slot,
  );
}
