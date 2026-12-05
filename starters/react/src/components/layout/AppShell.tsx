import {
  SidebarInset,
  SidebarProvider,
} from '@/components/sidebar/Sidebar';
import type { CSSProperties, ReactNode } from 'react';
import { CloudSidebar } from './AppSidebar';
import { MobileTopBar } from './MobileTopBar';

/** 外框寬度變數設在 SidebarProvider（vd-rules/patterns/app-shell.md rules） */
// 768–1023 預設收合成 56 圖示列，≥ 1024 展開（responsive.md sidebar）；< 768 由 VD Sidebar 自動變抽屜
const DEFAULT_OPEN =
  typeof window === 'undefined' || window.innerWidth >= 1024;

const providerStyle = {
  '--sidebar-width': '180px',
  '--sidebar-width-icon': '56px',
} as CSSProperties;

/**
 * App Shell：雲朵側欄＋灰底內容區（bg-app-canvas 由 layout 固定提供，頁面不覆寫）。
 * 頁面傳入 header（PageHeader）與 children（內容區）。
 * 手機（< 768）：側欄變抽屜、上方加 MobileTopBar（vd-rules/patterns/responsive.md）。
 * 詳細頁、表單頁傳 topBar="none"：手機上由 PageHeader 顯示「← 返回」列，不顯示全域頂列。
 */
export function AppShell({
  header,
  children,
  topBar = 'global',
}: {
  header: ReactNode;
  children: ReactNode;
  topBar?: 'global' | 'none';
}) {
  return (
    <SidebarProvider
      defaultOpen={DEFAULT_OPEN}
      style={providerStyle}
      className="h-svh min-h-0"
    >
      <CloudSidebar collapsible="icon" variant="sidebar" />
      <SidebarInset className="h-svh min-h-0 overflow-hidden bg-app-canvas">
        {topBar === 'global' ? <MobileTopBar /> : null}
        {header}
        {/* relative：讓底部選取列（BulkSelectionBar）貼齊內容區可視範圍底部，不隨捲動移動 */}
        <div className="relative flex min-h-0 flex-1 flex-col">
          {/* 手機白卡左右 12、卡片間距 12；桌機左右 16、間距 16 */}
          <main className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto px-3 pt-1 pb-4 md:gap-4 md:px-4">
            {children}
          </main>
          {/* 底部浮動層：BulkSelectionBar 用 portal 放到這裡 */}
          <div
            id="app-bottom-slot"
            className="pointer-events-none absolute inset-x-0 bottom-3 z-40 flex justify-center"
          />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
