'use client';

import { CopyButton } from './CopyButton';

const buttonClass =
  'inline-flex h-7 items-center gap-1.5 rounded-md border border-border bg-background px-2.5 text-xs font-medium text-grayscale-800 shadow-sm';

const copyLabels = {
  en: {
    markdown: 'Copy Markdown',
    registry: 'Copy registry URL',
  },
  'zh-tw': {
    markdown: '複製 Markdown',
    registry: '複製 registry URL',
  },
} as const;

// Fetches the page's .md file (scripts/markdown.ts) on click. Passing the
// pending text to ClipboardItem keeps the click's user activation in
// Safari, which rejects writeText after an await.
function copyMarkdown(markdownUrl: string) {
  const clipboard = navigator.clipboard;
  if (!clipboard) {
    return Promise.reject(new Error('Clipboard unavailable'));
  }
  const text = fetch(markdownUrl).then((res) => {
    if (!res.ok) throw new Error(`${markdownUrl}: ${res.status}`);
    return res.text();
  });
  if (!clipboard.write || typeof ClipboardItem === 'undefined') {
    return text.then((value) => clipboard.writeText(value));
  }
  return clipboard.write([new ClipboardItem({ 'text/plain': text })]);
}

export function TitleActions({
  markdownUrl,
  registryUrl,
  locale = 'en',
}: {
  markdownUrl: string;
  registryUrl?: string;
  locale?: keyof typeof copyLabels;
}) {
  const labels = copyLabels[locale];

  return (
    <div className="title-actions not-prose -mt-2 mb-6 flex flex-wrap items-center gap-2">
      <CopyButton
        copy={() => copyMarkdown(markdownUrl)}
        label={labels.markdown}
        className={buttonClass}
      />
      {registryUrl ? (
        <CopyButton
          copy={() => navigator.clipboard.writeText(registryUrl)}
          label={labels.registry}
          className={buttonClass}
        >
          <ChainIcon className="size-3.5" />
        </CopyButton>
      ) : null}
    </div>
  );
}

function ChainIcon(props: React.SVGProps<SVGSVGElement>) {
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
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}
