'use client';

import { cn } from '@/lib/utils';
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import type { ReactNode } from 'react';
import { scrollableCode } from '~/components/docs/scrollableCode';
import { previewSources } from '~/components/previews/__sources__';
import { PreviewToolbar } from './PreviewToolbar';

type Align = 'center' | 'start' | 'stretch';

const alignClass: Record<Align, string> = {
  center: 'items-center justify-center max-xl:justify-center-safe',
  start: 'items-start justify-start flex-col',
  stretch: 'items-stretch justify-stretch flex-col',
};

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
  /** Reduce empty space around short examples without limiting wrapped content. */
  compact?: boolean;
  mobilePreview?: 'sidebar' | 'cloud-sidebar';
  /** Tailwind class for the preview panel min-height. */
  minHeight?: string;
};

export function ComponentPreview({
  children,
  className,
  name,
  align,
  centered = true,
  compact = false,
  mobilePreview,
  minHeight = compact
    ? 'min-h-24 sm:min-h-30'
    : 'min-h-36 sm:min-h-44',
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
        mobilePreview === 'sidebar' && 'max-md:[&>div]:h-24',
        mobilePreview === 'cloud-sidebar' && 'max-md:[&>div]:h-76',
        alignClass[resolvedAlign],
        className,
      )}
    >
      {children}
    </div>
  );

  const frameClass =
    'not-prose group/preview my-6 overflow-hidden rounded-lg border border-border bg-background';

  if (!name || !entry) {
    return <div className={frameClass}>{preview}</div>;
  }

  return (
    <BaseTabs.Root
      data-docs-tabs=""
      className={frameClass}
      defaultValue="preview"
    >
      <PreviewToolbar
        label={name}
        tabs={[
          { value: 'preview', label: isZh ? '預覽' : 'Preview' },
          { value: 'code', label: isZh ? '程式碼' : 'Code' },
        ]}
        source={entry.source}
      />
      <BaseTabs.Panel value="preview">{preview}</BaseTabs.Panel>
      <BaseTabs.Panel value="code">
        <div
          className="docs-source max-h-[28rem] overflow-auto bg-(--docs-bg-subtle) p-4 font-mono text-caption-1 leading-(--docs-leading-code) [&_pre]:!m-0 [&_pre]:!bg-transparent"
          ref={scrollableCode}
          dangerouslySetInnerHTML={{ __html: entry.html }}
        />
      </BaseTabs.Panel>
    </BaseTabs.Root>
  );
}
