'use client';

import { cn } from '@/lib/utils';
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import type { ReactNode } from 'react';
import { previewSources } from '~/components/previews/__sources__';
import { CopySourceButton } from './CopySourceButton';

type Align = 'center' | 'start' | 'stretch';

const alignClass: Record<Align, string> = {
  center: 'items-center justify-center max-xl:justify-center-safe',
  start: 'items-start justify-start flex-col',
  stretch: 'items-stretch justify-stretch flex-col',
};

const tabClass =
  'relative min-h-11 docs-toolbar-tab cursor-pointer px-2 text-body font-medium text-grayscale-700 hover:text-foreground data-[active]:text-primary-700 data-[active]:after:absolute data-[active]:after:inset-x-2 data-[active]:after:bottom-0 data-[active]:after:h-0.5 data-[active]:after:bg-primary';

type ComponentPreviewProps = {
  children: ReactNode;
  className?: string;
  /**
   * Export name from a src-v2 example. Without a name, only the
   * rendered preview is shown (no Code tab).
   */
  name?: string;
  align?: Align;
  /** Legacy: when false, align="start". */
  centered?: boolean;
  /** Tailwind class for the preview panel min-height. */
  minHeight?: string;
};

export function ComponentPreview({
  children,
  className,
  name,
  align,
  centered = true,
  minHeight = 'min-h-36 sm:min-h-44',
}: ComponentPreviewProps) {
  const resolvedAlign: Align =
    align ?? (centered ? 'center' : 'start');
  const entry = name ? previewSources[name] : undefined;
  const { locale } = useI18n();
  const isZh = locale === 'zh-tw';
  const preview = (
    <div
      className={cn(
        'flex flex-wrap gap-4 max-xl:relative max-xl:overflow-x-auto max-xl:overscroll-x-contain',
        resolvedAlign === 'start' ? 'p-2 sm:p-4' : 'p-4 sm:p-8',
        minHeight,
        alignClass[resolvedAlign],
        className,
      )}
    >
      {children}
    </div>
  );

  const frameClass =
    'not-prose group/preview my-6 overflow-hidden rounded-lg border border-border bg-background';

  if (!entry) {
    return <div className={frameClass}>{preview}</div>;
  }

  return (
    <BaseTabs.Root className={frameClass} defaultValue="preview">
      <div className="flex items-center justify-between border-b border-border px-2 sm:px-3">
        <BaseTabs.List
          aria-label={name}
          className="inline-flex items-center gap-1"
        >
          <BaseTabs.Tab value="preview" className={tabClass}>
            {isZh ? '預覽' : 'Preview'}
          </BaseTabs.Tab>
          <BaseTabs.Tab value="code" className={tabClass}>
            {isZh ? '程式碼' : 'Code'}
          </BaseTabs.Tab>
        </BaseTabs.List>
        <CopySourceButton inline source={entry.source} />
      </div>
      <BaseTabs.Panel value="preview">{preview}</BaseTabs.Panel>
      <BaseTabs.Panel value="code">
        <div
          className="max-h-[28rem] overflow-auto bg-(--docs-bg-subtle) p-4 font-mono text-caption-1 leading-(--docs-leading-code) [&_pre]:!m-0 [&_pre]:!bg-transparent"
          dangerouslySetInnerHTML={{ __html: entry.html }}
        />
      </BaseTabs.Panel>
    </BaseTabs.Root>
  );
}
