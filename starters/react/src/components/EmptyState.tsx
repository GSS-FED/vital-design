import { InboxIcon } from '@/icons/InboxIcon';
import type { ReactNode } from 'react';

/**
 * 空狀態（vd-rules/patterns/empty-state.md）。
 * VD 沒有共用空狀態插圖（Notion E7），待補；先用 VD 圖示放在 240×188 的插圖區代替。
 */
export function EmptyState({
  message,
  action,
}: {
  message: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 p-4">
      <div
        aria-hidden
        className="flex h-47 w-60 items-center justify-center rounded-md bg-grayscale-opacity-100 text-grayscale-opacity-400"
      >
        <InboxIcon className="size-16" />
      </div>
      <p className="text-center text-body text-grayscale-opacity-600">
        {message}
      </p>
      {action}
    </div>
  );
}
