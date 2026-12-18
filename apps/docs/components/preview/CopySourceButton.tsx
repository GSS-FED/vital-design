'use client';

import { useI18n } from 'fumadocs-ui/contexts/i18n';
import { useState } from 'react';

export function CopySourceButton({
  source,
  inline = false,
}: {
  source: string;
  inline?: boolean;
}) {
  const { locale } = useI18n();
  const isZh = locale === 'zh-tw';
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        void navigator.clipboard.writeText(source).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        });
      }}
      className={
        inline
          ? 'inline-flex min-h-9 min-w-20 cursor-pointer items-center justify-center gap-1.5 rounded-md px-2 text-body font-medium text-grayscale-700 hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary-700'
          : 'absolute right-2 top-2 z-10 inline-flex h-7 items-center gap-1 rounded-md border border-border bg-background px-2 text-caption-2 font-medium text-grayscale-700 shadow-sm transition-colors hover:bg-(--docs-bg-subtle)'
      }
      aria-live="polite"
      aria-label={
        copied
          ? isZh
            ? '已複製原始碼'
            : 'Source copied'
          : isZh
            ? '複製原始碼'
            : 'Copy source'
      }
    >
      {copied ? (
        <>
          <CheckIcon className="size-3" />
          {isZh ? '已複製' : 'Copied'}
        </>
      ) : (
        <>
          <CopyIcon className="size-3" />
          {isZh ? '複製' : 'Copy'}
        </>
      )}
    </button>
  );
}

function CopyIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
