'use client';

import { CircleXmarkIcon } from '@/icons/CircleXmarkIcon';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import { type ReactNode, useEffect, useRef, useState } from 'react';

type Status = 'idle' | 'copied' | 'failed';

const messages = {
  en: {
    copied: 'Copied',
    failed: 'Failed',
    error: 'Copy failed. Try again.',
  },
  'zh-tw': {
    copied: '已複製',
    failed: '失敗',
    error: '複製失敗，請重試。',
  },
};

export function CopyButton({
  copy,
  label,
  source = false,
  className,
  children,
}: {
  copy: () => Promise<void>;
  label: string;
  source?: boolean;
  className: string;
  children?: ReactNode;
}) {
  const { locale } = useI18n();
  const isZh = locale === 'zh-tw';
  const text = messages[isZh ? 'zh-tw' : 'en'];
  const [status, setStatus] = useState<Status>('idle');
  const timer = useRef<number | undefined>(undefined);
  const request = useRef(0);

  useEffect(
    () => () => {
      request.current++;
      window.clearTimeout(timer.current);
    },
    [],
  );

  async function handleCopy() {
    const id = ++request.current;
    window.clearTimeout(timer.current);
    let result: Status;
    try {
      await copy();
      result = 'copied';
    } catch {
      result = 'failed';
    }
    if (id !== request.current) return;
    setStatus(result);
    timer.current = window.setTimeout(
      () => setStatus('idle'),
      result === 'failed' ? 3000 : 1500,
    );
  }

  const value = status === 'idle' ? label : text[status];
  const iconSize = source ? 'size-3' : 'size-3.5';
  const sourceLabel = isZh ? '複製原始碼' : 'Copy source';
  const copiedLabel = isZh ? '已複製原始碼' : 'Source copied';
  const announcement =
    status === 'failed'
      ? text.error
      : source
        ? copiedLabel
        : text.copied;

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      className={className}
      data-copy-state={status}
      aria-label={
        status === 'idle'
          ? source
            ? sourceLabel
            : label
          : announcement
      }
    >
      {status === 'copied' ? (
        <CheckIcon className={iconSize} />
      ) : status === 'failed' ? (
        <CircleXmarkIcon className={iconSize} />
      ) : (
        (children ?? <CopyIcon className={iconSize} />)
      )}
      <span className="grid" aria-hidden="true">
        {/* Reserve the longer label so adjacent controls never move. */}
        <span className="invisible col-start-1 row-start-1">
          {source ? text.copied : label}
        </span>
        <span className="col-start-1 row-start-1">{value}</span>
      </span>
      <span className="sr-only" role="status">
        {status === 'idle' ? '' : announcement}
      </span>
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
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
