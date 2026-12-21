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
  type SearchItemType,
  type SharedProps,
  useSearchList,
} from 'fumadocs-ui/components/dialog/search';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import { useEffect, useId, useMemo, useRef, useState } from 'react';

async function initOrama(locale?: string) {
  const { create } = await import('@orama/orama');

  if (locale === 'zh-tw') {
    const { createDocsTokenizer } = await import(
      '~/lib/search-tokenizer'
    );
    return create({
      schema: { _: 'string' },
      components: {
        tokenizer: createDocsTokenizer(),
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

// Fumadocs owns selection and scrolling. Mirror the selected option for
// assistive technology while DOM focus stays on the input.
function SearchOption({
  item,
  onClick,
  onActive,
}: {
  item: SearchItemType;
  onClick: () => void;
  onActive: (id: string) => void;
}) {
  const { active } = useSearchList();
  const id = useId();
  useEffect(() => {
    if (active === item.id) onActive(id);
  }, [active, item.id, id, onActive]);
  return (
    <SearchDialogListItem
      id={id}
      role="option"
      aria-selected={active === item.id}
      tabIndex={-1}
      item={item}
      onClick={onClick}
      onMouseDown={(event) => event.preventDefault()}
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
  );
}

// Fumadocs caches even rejected index promises by URL. Keep the latest
// retry URL across dialog remounts so the recovered index stays reusable.
let indexAttempt = 0;

export function DocsSearchDialog({
  open,
  onOpenChange,
}: SharedProps) {
  const { locale, text } = useI18n();
  const listId = useId();
  const input = useRef<HTMLInputElement>(null);
  const [attempt, setAttempt] = useState(() => indexAttempt);
  const [activeId, setActiveId] = useState<string>();
  const trigger = useRef<HTMLElement | null>(null);
  const pointerTrigger = useRef<HTMLElement | null>(null);

  // Fumadocs opens the same dialog from its toolbar buttons and shortcut.
  // Capture the button even in browsers that don't focus it on click.
  useEffect(() => {
    function rememberTrigger(event: MouseEvent) {
      pointerTrigger.current =
        event.detail > 0 && event.target instanceof Element
          ? event.target.closest<HTMLElement>(
              '[data-search], [data-search-full]',
            )
          : null;
    }
    document.addEventListener('click', rememberTrigger, true);
    return () =>
      document.removeEventListener('click', rememberTrigger, true);
  }, []);

  const zh = locale === 'zh-tw';
  // Track the submitted term separately so a previous selection cannot be
  // opened during the debounce window or while Orama is still searching.
  const [search, setSearch] = useState('');
  const {
    search: submitted,
    setSearch: submit,
    query,
  } = useDocsSearch({
    delayMs: 0,
    type: 'static',
    from: attempt ? `/api/search?retry=${attempt}` : '/api/search',
    locale,
    initOrama,
  });
  useEffect(() => {
    if (search === submitted) return;
    const timer = window.setTimeout(() => submit(search), 100);
    return () => window.clearTimeout(timer);
  }, [search, submitted, submit]);

  const pending = submitted !== search || query.isLoading;
  const items = useMemo<SortedResult[] | null>(() => {
    if (
      pending ||
      query.error ||
      query.data === 'empty' ||
      query.data === undefined
    )
      return null;
    return prioritizeTitle(query.data, search);
  }, [pending, query.data, query.error, search]);

  const count = items?.length ?? 0;
  const resultsLabel = zh ? '搜尋結果' : 'Search results';

  return (
    <SearchDialog
      search={search}
      onSearchChange={setSearch}
      isLoading={pending}
      open={open}
      onOpenChange={onOpenChange}
    >
      <SearchDialogOverlay />
      <SearchDialogContent
        className="docs-search-dialog outline-none md:top-[max(1rem,calc(50%_-_250px))]"
        onOpenAutoFocus={(event) => {
          if (
            pointerTrigger.current &&
            event.target instanceof HTMLElement
          ) {
            trigger.current = pointerTrigger.current;
            pointerTrigger.current = null;
            event.preventDefault();
            event.target.focus({ preventScroll: true });
            return;
          }
          trigger.current =
            document.activeElement instanceof HTMLElement
              ? document.activeElement
              : null;
        }}
        onCloseAutoFocus={(event) => {
          if (trigger.current?.isConnected) {
            event.preventDefault();
            trigger.current.focus({ preventScroll: true });
          }
        }}
      >
        <SearchDialogHeader className="pointer-coarse:py-1.5 max-sm:py-1.5">
          <SearchDialogIcon aria-hidden="true" />
          <SearchDialogInput
            ref={input}
            aria-label={text.search}
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={count > 0}
            aria-controls={count ? listId : undefined}
            aria-activedescendant={count ? activeId : undefined}
          />
          <span role="status" className="sr-only">
            {items
              ? count
                ? zh
                  ? `找到 ${count} 筆結果`
                  : `${count} ${count === 1 ? 'result' : 'results'}`
                : text.searchNoResult
              : ''}
          </span>
          <SearchDialogClose
            onKeyDown={(event) => {
              // The default list handles Enter on window, even on the close button.
              if (
                ['Enter', 'ArrowUp', 'ArrowDown'].includes(event.key)
              )
                event.stopPropagation();
            }}
            className="max-sm:min-h-11 max-sm:min-w-11 pointer-coarse:min-h-11 pointer-coarse:min-w-11"
            aria-label={zh ? 'ESC 關閉搜尋' : 'ESC Close search'}
          />
        </SearchDialogHeader>
        {!pending && query.error && (
          <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-2 text-sm text-foreground">
            <span role="alert">
              {zh
                ? '無法載入搜尋結果。'
                : 'Could not load search results.'}
            </span>
            <button
              type="button"
              className="min-h-11 shrink-0 rounded-md px-3 font-medium text-(color:--docs-fg-link) hover:bg-fd-accent"
              onClick={() => {
                input.current?.focus();
                setAttempt(++indexAttempt);
              }}
            >
              {zh ? '重試' : 'Retry'}
            </button>
          </div>
        )}
        <SearchDialogList
          id={listId}
          role={count ? 'listbox' : undefined}
          aria-label={count ? resultsLabel : undefined}
          className="docs-search"
          items={items}
          Item={(props) => (
            <SearchOption {...props} onActive={setActiveId} />
          )}
        />
      </SearchDialogContent>
    </SearchDialog>
  );
}
