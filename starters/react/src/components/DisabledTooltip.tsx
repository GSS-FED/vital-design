import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/tooltip/Tooltip';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

/**
 * disabled 元件＋Tooltip 說明原因（vd-rules/components/button.md keep-disabled-visible、patterns/states.md）。
 * disabled 的 <button> 收不到滑鼠與焦點事件，Tooltip 不會出現；所以外面包一層可聚焦的 span 當觸發點。
 * 代價：鍵盤 Tab 會在這個 span 停一次（讀出 Tooltip 說明，可接受）。
 * reason 為空時不包，直接回傳 children。
 *
 * <DisabledTooltip reason="請先填寫計畫名稱"><Button disabled>下一步</Button></DisabledTooltip>
 */
export function DisabledTooltip({
  reason,
  children,
  className,
}: {
  reason?: string | null;
  children: ReactNode;
  className?: string;
}) {
  if (!reason) return <>{children}</>;
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <span
            tabIndex={0}
            aria-label={reason}
            className={cn(
              'inline-flex rounded-full focus-visible:shadow-focus-ring-primary focus-visible:outline-none',
              className,
            )}
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent>{reason}</TooltipContent>
    </Tooltip>
  );
}
