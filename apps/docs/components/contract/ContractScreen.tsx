'use client';

import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import { useState } from 'react';
import { DocsCodeBlock } from '~/components/docs/DocsCodeBlock';
import { scrollableCode } from '~/components/docs/scrollableCode';
import { PreviewToolbar } from '~/components/preview/PreviewToolbar';
import { demoSources } from './__data__';

const frameworks = [
  { value: 'react', label: 'React', binding: '@ui-sdk/react' },
  { value: 'svelte', label: 'Svelte', binding: '@ui-sdk/svelte' },
  { value: 'web', label: 'Web Components', binding: '@ui-sdk/web' },
] as const;

type Framework = (typeof frameworks)[number]['value'];

const codeClass =
  'overflow-auto bg-(--docs-bg-subtle) p-4 font-mono text-caption-1 leading-(--docs-leading-code) [&_pre]:!m-0 [&_pre]:!bg-transparent';

/**
 * The same screen in each framework: a live demo next to its source. The
 * demos are separate pages built by packages/vital-ui (build:demo) and
 * embedded in an iframe, because the contract's styles target the same
 * data-slot names as the docs site's own components. Each demo follows the
 * site's dark mode itself (demo/frame.ts).
 */
export function ContractScreen() {
  const { locale } = useI18n();
  const [framework, setFramework] = useState<Framework>('react');
  const source = demoSources[framework];
  const binding = frameworks.find(
    ({ value }) => value === framework,
  )!.binding;

  return (
    <BaseTabs.Root
      data-docs-tabs=""
      className="not-prose my-6 overflow-hidden rounded-lg border border-border bg-background"
      value={framework}
      onValueChange={(value) => setFramework(value as Framework)}
    >
      <PreviewToolbar
        sourceKey={framework}
        label={locale === 'zh-tw' ? '前端框架' : 'Framework'}
        tabs={frameworks}
        source={source.source}
      />
      <BaseTabs.Panel key={framework} value={framework}>
        <div className="flex items-center justify-between gap-2 max-sm:flex-col max-sm:items-start max-sm:gap-1 max-sm:[overflow-wrap:anywhere] border-b border-grayscale-opacity-200 px-4 py-2 text-caption-2 text-grayscale-700">
          <code>{binding}</code>
          <code>{source.file}</code>
        </div>
        <iframe
          key={framework}
          src={`/vital-ui/demo/${framework}.html`}
          title={
            locale === 'zh-tw'
              ? `使用 ${binding} 實作的通知設定`
              : `Notification settings rendered with ${binding}`
          }
          className="block h-[22rem] w-full border-0 border-b border-grayscale-opacity-200"
        />
        <div
          className={`docs-source max-h-[28rem] ${codeClass}`}
          ref={scrollableCode}
          dangerouslySetInnerHTML={{ __html: source.html }}
        />
      </BaseTabs.Panel>
    </BaseTabs.Root>
  );
}

/** One demo file, such as the stylesheet all three demos share. */
export function ContractSource({
  file,
}: {
  file: keyof typeof demoSources;
}) {
  const { source, html, file: title } = demoSources[file];
  return (
    <DocsCodeBlock title={title} source={source}>
      <div
        className="[&_pre]:m-0 [&_pre]:w-max [&_pre]:min-w-full [&_pre]:bg-transparent [&_code]:flex [&_code]:flex-col"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </DocsCodeBlock>
  );
}
