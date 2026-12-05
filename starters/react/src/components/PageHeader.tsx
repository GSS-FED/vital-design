import { Button } from '@/components/button/Button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/tooltip/Tooltip';
import { useIsMobile } from '@/hooks/useIsMobile';
import { AngleLeftSolidIcon } from '@/icons/AngleLeftSolidIcon';
import { PlusIcon } from '@/icons/PlusIcon';
import type { ReactNode } from 'react';

type PrimaryAction = { label: string; onClick: () => void };

/**
 * 頁首（vd-rules/patterns/app-shell.md pageHeader、detail-page header.back、responsive.md page-header）。
 * VD 沒有 PageHeader 元件，待補。
 * - 桌機：高 60、左右 16；標題 text-h1 font-bold；primaryAction 是最右邊的 Large Primary。
 * - 手機：標題單獨一列、Tabs 在下方可左右滑；primaryAction 變成標題列右側的圓形「＋」（依 BizForm）。
 *   有 back 時改成「← 返回」列（AppShell 要傳 topBar="none"），標題在返回列下方。
 */
export function PageHeader({
  title,
  back,
  tabs,
  actions,
  mobileActions,
  primaryAction,
}: {
  title: string;
  /** 詳細頁／表單頁：桌機「‹ 上一層名稱」就是標題；手機是「← 返回」列 */
  back?: { label: string; onBack: () => void };
  tabs?: ReactNode;
  /** 其他動作（⋯、次要按鈕）。有 back 時手機會放在返回列右側 */
  actions?: ReactNode;
  /** 手機版要換成不同按鈕時傳（例：表單頁手機只放［取消］，［送出］放在內容最後） */
  mobileActions?: ReactNode;
  /** 頁面唯一的主要動作（新增類） */
  primaryAction?: PrimaryAction;
}) {
  const isMobile = useIsMobile();
  if (isMobile)
    return (
      <MobilePageHeader
        {...{
          title,
          back,
          tabs,
          actions: mobileActions ?? actions,
          primaryAction,
        }}
      />
    );

  return (
    <header className="flex h-15 shrink-0 items-center justify-between gap-4 px-4">
      <div className="flex min-w-0 items-center gap-8">
        {back ? (
          <div className="flex items-center gap-2">
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="text"
                    theme="default"
                    size="icon-lg"
                    aria-label={`返回${back.label}`}
                    onClick={back.onBack}
                  />
                }
              >
                <AngleLeftSolidIcon className="size-5" />
              </TooltipTrigger>
              <TooltipContent>返回{back.label}</TooltipContent>
            </Tooltip>
            <h1 className="text-h1 font-bold text-grayscale-opacity-900">
              {title}
            </h1>
          </div>
        ) : (
          <h1 className="text-h1 font-bold text-grayscale-opacity-900">
            {title}
          </h1>
        )}
        {tabs ? <div className="pt-2.5">{tabs}</div> : null}
      </div>
      {actions || primaryAction ? (
        <div className="flex shrink-0 items-center gap-2">
          {actions}
          {primaryAction ? (
            <Button
              size="lg"
              theme="primary"
              onClick={primaryAction.onClick}
            >
              <PlusIcon data-icon="inline-start" />
              {primaryAction.label}
            </Button>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}

function MobilePageHeader({
  title,
  back,
  tabs,
  actions,
  primaryAction,
}: {
  title: string;
  back?: { label: string; onBack: () => void };
  tabs?: ReactNode;
  actions?: ReactNode;
  primaryAction?: PrimaryAction;
}) {
  return (
    <header className="flex shrink-0 flex-col">
      {back ? (
        <div className="flex h-14 items-center justify-between gap-2 border-b border-grayscale-opacity-200 bg-background px-2">
          <Button
            variant="text"
            theme="default"
            aria-label={`返回${back.label}`}
            onClick={back.onBack}
          >
            <AngleLeftSolidIcon
              data-icon="inline-start"
              className="size-5"
            />
            返回
          </Button>
          {actions ? (
            <div className="flex shrink-0 items-center gap-2">
              {actions}
            </div>
          ) : null}
        </div>
      ) : null}
      <div className="flex items-center justify-between gap-3 px-3 pt-3 pb-1">
        <h1 className="min-w-0 text-h1 font-bold text-grayscale-opacity-900">
          {title}
        </h1>
        <div className="flex shrink-0 items-center gap-2">
          {!back ? actions : null}
          {primaryAction ? (
            <Button
              theme="primary"
              size="icon-lg"
              className="rounded-full"
              aria-label={primaryAction.label}
              onClick={primaryAction.onClick}
            >
              <PlusIcon className="size-5" />
            </Button>
          ) : null}
        </div>
      </div>
      {tabs ? (
        <div className="overflow-x-auto px-3 [scrollbar-width:none]">
          {tabs}
        </div>
      ) : null}
    </header>
  );
}
