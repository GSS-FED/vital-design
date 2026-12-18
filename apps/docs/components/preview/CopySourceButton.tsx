'use client';

import { useI18n } from 'fumadocs-ui/contexts/i18n';
import { CopyButton } from '../docs/CopyButton';

export function CopySourceButton({
  source,
  inline = false,
}: {
  source: string;
  inline?: boolean;
}) {
  const { locale } = useI18n();
  const isZh = locale === 'zh-tw';

  return (
    <CopyButton
      source
      label={isZh ? '複製' : 'Copy'}
      copy={() => navigator.clipboard.writeText(source)}
      className={
        inline
          ? 'inline-flex min-h-9 max-sm:min-h-11 pointer-coarse:min-h-11 min-w-20 cursor-pointer items-center justify-center gap-1.5 rounded-md px-2 text-body font-medium text-grayscale-700'
          : 'absolute right-2 top-2 z-10 inline-flex h-7 max-sm:static max-sm:h-11 items-center gap-1 rounded-md border border-border bg-background px-2 text-caption-2 font-medium text-grayscale-700 shadow-sm'
      }
    />
  );
}
