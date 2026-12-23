import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import type { ReactNode } from 'react';
import { baseOptions } from '~/app/layout.config';
import { DocsNavigation } from '~/components/docs/DocsNavigation';
import { DocsProviders } from '~/components/docs/DocsProviders';
import { withExternalLlmsLink } from '~/lib/llms';
import { source } from '~/lib/source';

export default function Layout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <DocsProviders locale="zh-tw">
      <DocsNavigation />
      <DocsLayout
        tree={withExternalLlmsLink(source.getPageTree('zh-tw'))}
        {...baseOptions('zh-tw')}
      >
        {children}
      </DocsLayout>
    </DocsProviders>
  );
}
