'use client';

import { cn } from '@/lib/utils';
import { CodeBlock } from 'fumadocs-ui/components/codeblock';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import type { ComponentProps } from 'react';
import { CopySourceButton } from '../preview/CopySourceButton';

function languageLabel(language: string, isZh: boolean) {
  switch (language) {
    case 'bash':
    case 'shell':
    case 'sh':
      return isZh ? '終端機' : 'Terminal';
    case 'ts':
      return 'TypeScript';
    case 'js':
      return 'JavaScript';
    case 'md':
    case 'markdown':
      return 'Markdown';
    case 'text':
    case 'txt':
    case 'plaintext':
      return isZh ? '純文字' : 'Plain text';
    default:
      return language.toUpperCase();
  }
}

export function DocsCodeBlock({
  language = 'text',
  title,
  source,
  className,
  children,
  ...props
}: ComponentProps<typeof CodeBlock> & {
  source: string;
  language?: string;
}) {
  const { locale } = useI18n();
  return (
    <CodeBlock
      {...props}
      title={title ?? languageLabel(language, locale === 'zh-tw')}
      className={cn('docs-code', className)}
      allowCopy={false}
      Actions={() => <CopySourceButton inline source={source} />}
    >
      {children}
    </CodeBlock>
  );
}
