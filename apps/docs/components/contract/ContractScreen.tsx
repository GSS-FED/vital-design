'use client';

import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import { useState } from 'react';
import { DocsCodeBlock } from '~/components/docs/DocsCodeBlock';
import { CopySourceButton } from '~/components/preview/CopySourceButton';
import { demoSources } from './__data__';

const frameworks = [
  { value: 'react', label: 'React', binding: '@ui-sdk/react' },
  { value: 'svelte', label: 'Svelte', binding: '@ui-sdk/svelte' },
  { value: 'web', label: 'Web Components', binding: '@ui-sdk/web' },
] as const;

type Framework = (typeof frameworks)[number]['value'];

const tabClass =
  'cursor-pointer rounded-md max-sm:min-h-11 px-3 py-1 font-medium text-grayscale-700 focus-visible:outline-2 focus-visible:outline-primary-700 focus-visible:-outline-offset-2 transition-colors hover:text-foreground data-[active]:bg-background data-[active]:text-foreground data-[active]:shadow-sm';

const codeClass =
  'overflow-auto bg-grayscale-100 p-4 font-mono text-caption-1 leading-(--docs-leading-code) [&_pre]:!m-0 [&_pre]:!bg-transparent';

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
    <div className="not-prose my-6 flex flex-col gap-2">
      <BaseTabs.Root
        value={framework}
        onValueChange={(value) => setFramework(value as Framework)}
      >
        <BaseTabs.List className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg bg-grayscale-opacity-100 p-1 text-body">
          {frameworks.map(({ value, label }) => (
            <BaseTabs.Tab
              key={value}
              value={value}
              className={tabClass}
            >
              {label}
            </BaseTabs.Tab>
          ))}
        </BaseTabs.List>
      </BaseTabs.Root>

      <div className="overflow-hidden rounded-xl border border-grayscale-opacity-200 bg-background">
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
        <div className="relative">
          <div className="max-sm:flex max-sm:justify-end max-sm:border-b max-sm:border-border max-sm:p-1">
            <CopySourceButton source={source.source} />
          </div>
          <div
            className={`max-h-[28rem] ${codeClass}`}
            dangerouslySetInnerHTML={{ __html: source.html }}
          />
        </div>
      </div>
    </div>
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
