'use client';

import { useDocsSearch } from 'fumadocs-core/search/client';
import type { SortedResult } from 'fumadocs-core/server';
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogListItem,
  SearchDialogOverlay,
  type SharedProps,
} from 'fumadocs-ui/components/dialog/search';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import { useMemo } from 'react';

async function initOrama(locale?: string) {
  const { create } = await import('@orama/orama');

  if (locale === 'zh-tw') {
    const { createTokenizer } = await import(
      '@orama/tokenizers/mandarin'
    );
    return create({
      schema: { _: 'string' },
      components: {
        tokenizer: createTokenizer(),
      },
    });
  }

  return create({
    schema: { _: 'string' },
    language: 'english',
  });
}

// Fumadocs returns each page followed by its matching headings and excerpts.
function prioritizeTitle(results: SortedResult[], search: string) {
  const title = search.trim().toLowerCase();
  const start = results.findIndex(
    (item) =>
      item.type === 'page' && item.content.toLowerCase() === title,
  );
  if (start <= 0) return results;

  let end = start + 1;
  while (end < results.length && results[end].type !== 'page') end++;
  return [
    ...results.slice(start, end),
    ...results.slice(0, start),
    ...results.slice(end),
  ];
}

export function DocsSearchDialog({
  open,
  onOpenChange,
}: SharedProps) {
  const { locale, text } = useI18n();
  const { search, setSearch, query } = useDocsSearch({
    type: 'static',
    locale,
    initOrama,
  });
  const items = useMemo<SortedResult[] | null>(() => {
    if (query.data === 'empty' || query.data === undefined)
      return null;
    return prioritizeTitle(query.data, search);
  }, [query.data, search]);

  return (
    <SearchDialog
      search={search}
      onSearchChange={setSearch}
      isLoading={query.isLoading}
      open={open}
      onOpenChange={onOpenChange}
    >
      <SearchDialogOverlay />
      <SearchDialogContent className="md:top-[max(1rem,calc(50%_-_250px))]">
        <SearchDialogHeader className="pointer-coarse:py-1.5 max-sm:py-1.5">
          <SearchDialogIcon />
          <SearchDialogInput aria-label={text.search} />
          <SearchDialogClose
            className="max-sm:min-h-11 max-sm:min-w-11 pointer-coarse:min-h-11 pointer-coarse:min-w-11"
            aria-label={
              locale === 'zh-tw' ? '關閉搜尋' : 'Close search'
            }
          />
        </SearchDialogHeader>
        <SearchDialogList
          className="docs-search"
          items={items}
          Item={({ item, onClick }) => (
            <SearchDialogListItem
              item={item}
              onClick={onClick}
              data-result={item.type}
              renderHighlights={(parts) =>
                parts.map((part, index) =>
                  part.styles?.highlight ? (
                    <mark key={index}>{part.content}</mark>
                  ) : (
                    part.content
                  ),
                )
              }
            />
          )}
        />
      </SearchDialogContent>
    </SearchDialog>
  );
}
