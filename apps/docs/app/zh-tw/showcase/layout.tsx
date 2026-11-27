import { HomeLayout } from 'fumadocs-ui/layouts/home';
import type { ReactNode } from 'react';
import { baseOptions } from '~/app/layout.config';
import { DocsProviders } from '~/components/docs/DocsProviders';

export default function Layout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <DocsProviders locale="zh-tw">
      <HomeLayout
        {...baseOptions('zh-tw')}
        // Chinese only for now; the language switch would lead to a 404.
        i18n={false}
        links={[
          { text: '文件', url: '/zh-tw/docs/getting-started' },
          {
            text: '設計系統（CSS）',
            url: '/zh-tw/docs/experimental/design-system',
          },
          {
            text: '+ ui-sdk',
            url: '/zh-tw/docs/experimental/ui-sdk',
          },
        ]}
      >
        {children}
      </HomeLayout>
    </DocsProviders>
  );
}
