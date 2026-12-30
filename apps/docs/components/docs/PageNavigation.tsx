import { AngleLeftIcon } from '@/icons/AngleLeftIcon';
import { AngleRightIcon } from '@/icons/AngleRightIcon';
import { cn } from '@/lib/utils';
import Link from 'fumadocs-core/link';
import type { findNeighbour } from 'fumadocs-core/server';
import type { DocsLocale } from '~/lib/i18n';

export function PageNavigation({
  neighbours,
  locale,
}: {
  neighbours: ReturnType<typeof findNeighbour>;
  locale: DocsLocale;
}) {
  if (!neighbours.previous && !neighbours.next) return null;
  const zh = locale === 'zh-tw';

  return (
    <nav
      aria-label={zh ? '文件翻頁' : 'Page navigation'}
      className="@container grid grid-cols-2 gap-3 pb-6"
    >
      {(['previous', 'next'] as const).map((direction) => {
        const item = neighbours[direction];
        if (!item) return null;
        const next = direction === 'next';
        const Icon = next ? AngleRightIcon : AngleLeftIcon;
        const label = next
          ? zh
            ? '下一篇'
            : 'Next'
          : zh
            ? '上一篇'
            : 'Previous';

        return (
          <Link
            key={direction}
            href={item.url}
            rel={next ? 'next' : 'prev'}
            className={cn(
              'group/page flex min-h-18 items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 only:col-span-full @max-lg:col-span-full dark:border-grayscale-300',
              'motion-safe:transition-colors hover:border-primary-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700',
              next && 'flex-row-reverse text-end',
            )}
          >
            <Icon className="size-4 shrink-0 text-grayscale-600 group-hover/page:text-(color:--docs-fg-link)" />
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="text-caption-1 text-grayscale-700">
                {label}
              </span>
              <span className="text-(length:--docs-text-body) font-medium leading-snug text-foreground [overflow-wrap:anywhere] group-hover/page:text-(color:--docs-fg-link)">
                {item.name}
              </span>
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
