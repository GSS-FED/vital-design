'use client';

import { cn } from '@/lib/utils';
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { CopySourceButton } from './CopySourceButton';

const tabClass =
  'relative min-h-11 docs-toolbar-tab cursor-pointer px-2 text-body @max-[21rem]/toolbar:px-1 @max-[21rem]/toolbar:text-caption-2 font-medium text-grayscale-700 hover:text-foreground data-[active]:text-(color:--docs-fg-link)';

export function PreviewToolbar({
  label,
  tabs,
  source,
  sourceKey,
}: {
  label: string;
  tabs: readonly { value: string; label: string }[];
  source: string;
  sourceKey?: string;
}) {
  return (
    <div
      className={cn(
        'flex items-center justify-between border-b border-border px-2 sm:px-3',
        tabs.length > 2 && '@container/toolbar',
      )}
    >
      <div className="min-w-0 overflow-x-auto">
        <BaseTabs.List
          aria-label={label}
          className="relative flex w-max items-center gap-1 whitespace-nowrap @max-[21rem]/toolbar:gap-0"
        >
          {tabs.map((tab) => (
            <BaseTabs.Tab
              key={tab.value}
              value={tab.value}
              className={tabClass}
            >
              {tab.label}
            </BaseTabs.Tab>
          ))}
          <BaseTabs.Indicator className="docs-tab-indicator docs-tab-indicator-inset" />
        </BaseTabs.List>
      </div>
      <CopySourceButton key={sourceKey} source={source} />
    </div>
  );
}
