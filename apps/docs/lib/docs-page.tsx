// The docs page for one slug in one locale, shared by the en and zh-tw
// routes. Lives outside app/ because a Next.js page file may only export
// the fields Next.js defines.
import { findNeighbour } from 'fumadocs-core/server';
import type { TableOfContents } from 'fumadocs-core/server';
import { Callout } from 'fumadocs-ui/components/callout';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import { TypeTable } from 'fumadocs-ui/components/type-table';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from 'fumadocs-ui/page';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ComponentProps, FC } from 'react';
import { MdxPre } from '~/components/docs/MdxPre';
import { MobileTableOfContents } from '~/components/docs/MobileTableOfContents';
import { PageNavigation } from '~/components/docs/PageNavigation';
import { TitleActions } from '~/components/docs/TitleActions';
import { ComponentPreview } from '~/components/preview/ComponentPreview';
import { type DocsLocale } from '~/lib/i18n';
import { source } from '~/lib/source';
import { hasZhTranslation } from '~/lib/translation-file';
import registry from '../../../registry.json';

// fumadocs-mdx generates body, toc, etc. from CompiledMDXProperties, but
// the base PageData type in fumadocs-core doesn't declare them. Cast to access.
interface CompiledPageData {
  title?: string;
  description?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  body: FC<any>;
  toc: TableOfContents;
  full?: boolean;
}

// Keep string literals intact and let long generic types wrap before
// their arguments without introducing spaces into copied code.
function DocsApiCode({ children, ...props }: ComponentProps<'code'>) {
  if (typeof children !== 'string')
    return <code {...props}>{children}</code>;

  const generic = /^(\w+)(<\w+>)$/.exec(children);
  if (generic) {
    return (
      <code {...props}>
        {generic[1]}
        <wbr />
        {generic[2]}
      </code>
    );
  }

  if (/^'[^']+'( \| '[^']+')+$/.test(children)) {
    return (
      <code {...props}>
        {children.split(' | ').map((value, index) => (
          <span key={value}>
            {index > 0 && ' | '}
            <span data-api-literal="">{value}</span>
          </span>
        ))}
      </code>
    );
  }

  return <code {...props}>{children}</code>;
}

function DocsTableHeader({
  children,
  ...props
}: ComponentProps<'th'>) {
  const apiColumn =
    typeof children === 'string'
      ? {
          Prop: 'prop',
          Field: 'field',
          欄位: 'field',
          Option: 'option',
          選項: 'option',
          Method: 'method',
          方法: 'method',
        }[children]
      : undefined;
  return (
    <th scope="col" {...props} data-api-column={apiColumn}>
      {children}
    </th>
  );
}

function DocsCallout(props: ComponentProps<typeof Callout>) {
  return (
    <Callout {...props} data-docs-callout={props.type ?? 'info'} />
  );
}

const REGISTRY_BASE_URL = 'https://vittal.design/r';

// Pages such as Icons and Table of Contents document code that has no
// registry item of the same name; they get no registry URL.
const REGISTRY_ITEMS = new Set(
  registry.items.map((item) => item.name),
);

// Docs slug is not the registry item name for these nested block pages.
const REGISTRY_ITEM_BY_SLUG: Record<string, string> = {
  'blocks/sidebar/cloud/flat': 'sidebar-cloud-01',
  'blocks/sidebar/cloud/inline-submenus': 'sidebar-cloud-02',
  'blocks/sidebar/cloud/dropdown-submenus': 'sidebar-cloud-03',
  'blocks/sidebar/cloud/secondary-nav': 'sidebar-cloud-04',
  'blocks/sidebar/cloud/header-actions': 'sidebar-cloud-05',
  'blocks/sidebar/cloud/collapsible-submenus': 'sidebar-cloud-06',
};

function registryUrlFor(
  slug: string[] | undefined,
): string | undefined {
  if (!slug || slug.length === 0) return undefined;
  const [section] = slug;
  if (section !== 'components' && section !== 'blocks')
    return undefined;

  const item =
    REGISTRY_ITEM_BY_SLUG[slug.join('/')] ??
    (slug.length === 2 ? slug[1] : undefined);
  if (!item || !REGISTRY_ITEMS.has(item)) return undefined;
  return `${REGISTRY_BASE_URL}/${item}.json`;
}

export async function DocsContentPage({
  locale,
  slug,
}: {
  locale: DocsLocale;
  slug?: string[];
}) {
  const page = source.getPage(slug, locale);
  if (!page) notFound();

  const data = page.data as unknown as CompiledPageData;
  const MDX = data.body;
  // The sidebar also links to a static text file. Only paginate docs pages.
  const tree = source.getPageTree(locale);
  const neighbours = findNeighbour(
    {
      ...tree,
      children: tree.children.filter(
        (node) => node.type !== 'page' || node.url !== '/llms.txt',
      ),
    },
    page.url,
  );
  const translated = locale === 'en' || hasZhTranslation(slug);
  const registryUrl = registryUrlFor(slug);
  const slugPath = slug?.join('/') ?? '';
  return (
    <DocsPage
      article={{
        id: 'docs-content',
        tabIndex: -1,
        lang: translated && locale === 'zh-tw' ? 'zh-TW' : 'en',
        className:
          slugPath === 'getting-started/installation'
            ? 'docs-installation'
            : undefined,
      }}
      toc={
        // Changelog: list only months (##) and entries (###), not the
        // #### sections inside each entry.
        slugPath === 'changelog'
          ? data.toc.filter((item) => item.depth <= 3)
          : data.toc
      }
      tableOfContentPopover={{ component: <MobileTableOfContents /> }}
      full={data.full}
      footer={{
        component: (
          <PageNavigation neighbours={neighbours} locale={locale} />
        ),
      }}
    >
      {!translated ? (
        <Callout title="尚未翻譯">
          此頁尚無繁體中文，以下為英文原文。
        </Callout>
      ) : null}
      <header className="docs-article-header">
        <DocsTitle>{data.title}</DocsTitle>
        <DocsDescription>{data.description}</DocsDescription>
        <TitleActions
          markdownUrl={`${page.url}.md`}
          registryUrl={registryUrl}
          locale={locale}
        />
      </header>
      <DocsBody>
        <MDX
          components={{
            ...defaultMdxComponents,
            pre: MdxPre,
            code: DocsApiCode,
            th: DocsTableHeader,
            Callout: DocsCallout,
            Step,
            Steps,
            Tab,
            Tabs,
            TypeTable,
            ComponentPreview,
          }}
        />
      </DocsBody>
    </DocsPage>
  );
}

export function staticParamsFor(locale: DocsLocale) {
  return source
    .generateParams()
    .filter((entry) => entry.lang === locale)
    .map(({ slug }) => ({ slug }));
}

export async function metadataFor(
  locale: DocsLocale,
  slug: string[] | undefined,
): Promise<Metadata> {
  const page = source.getPage(slug, locale);
  if (!page) notFound();
  const data = page.data as unknown as CompiledPageData;
  const translated = locale === 'en' || hasZhTranslation(slug);
  const enUrl = source.getPage(slug, 'en')?.url;
  const zhUrl = hasZhTranslation(slug)
    ? source.getPage(slug, 'zh-tw')?.url
    : undefined;

  const languages: Record<string, string> = {};
  if (enUrl) languages.en = enUrl;
  if (zhUrl) languages['zh-TW'] = zhUrl;

  return {
    title: data.title,
    description: data.description,
    alternates: {
      ...(translated && zhUrl
        ? { languages }
        : enUrl
          ? { canonical: enUrl }
          : {}),
      // The same page as Markdown, written by scripts/markdown.ts.
      types: { 'text/markdown': `${page.url}.md` },
    },
    robots:
      locale === 'zh-tw' && !translated
        ? { index: false, follow: true }
        : undefined,
  };
}
