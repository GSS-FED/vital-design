'use client';

import { useMediaQuery } from 'fumadocs-core/utils/use-media-query';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import { useSidebar } from 'fumadocs-ui/provider';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

// Fumadocs owns these controls. Keep DOM-dependent selectors together.
const controls = {
  menu: '#nd-subnav button:not([data-search])',
  close: '[data-theme-toggle] + button',
  collapse: '#nd-sidebar button[data-collapsed]',
  expand: '#nd-docs-layout > div > button[data-collapsed]',
  search: '#nd-subnav [data-search], #nd-docs-layout [data-search]',
};

function trackCurrentPage(sidebar: HTMLElement) {
  // Folder contents remount without a route change. Mirror Fumadocs' own
  // active state for both folder links and leaf links.
  function sync() {
    sidebar
      .querySelectorAll(
        'a[aria-current="page"]:not([data-active="true"])',
      )
      .forEach((link) => link.removeAttribute('aria-current'));
    sidebar
      .querySelectorAll(
        'a[data-active="true"]:not([aria-current="page"])',
      )
      .forEach((link) => link.setAttribute('aria-current', 'page'));
  }
  sync();
  const observer = new MutationObserver(sync);
  observer.observe(sidebar, {
    childList: true,
    subtree: true,
    attributeFilter: ['data-active'],
  });
  return () => observer.disconnect();
}

// Anchor one highlight to the scrollable content so it moves with the list.
function trackHover(
  viewport: HTMLElement,
  highlight: '::before' | '::after',
) {
  const motion = window.matchMedia(
    '(hover: hover) and (prefers-reduced-motion: no-preference)',
  );
  let current: HTMLElement | null = null;
  function clear() {
    current = null;
    viewport.removeAttribute('data-docs-hover');
  }
  function move(event: PointerEvent) {
    if (!motion.matches || event.pointerType === 'touch') return;
    const item =
      event.target instanceof Element
        ? event.target.closest<HTMLElement>(
            'a[data-active], button[aria-expanded][data-state]',
          )
        : null;
    if (!item || item.dataset.active === 'true') return clear();
    if (item === current) return;
    current = item;
    const bounds = item.getBoundingClientRect();
    const parent = viewport.getBoundingClientRect();
    // Match each link's static hover box, including the shorter first
    // and last links in the table of contents.
    const box = getComputedStyle(item, highlight);
    const left = parseFloat(box.left) || 0;
    const top = parseFloat(box.top) || 0;
    const bottom = parseFloat(box.bottom) || 0;
    viewport.style.setProperty(
      '--hover-x',
      bounds.left - parent.left + left + 'px',
    );
    viewport.style.setProperty(
      '--hover-y',
      bounds.top - parent.top + viewport.scrollTop + top + 'px',
    );
    viewport.style.setProperty(
      '--hover-width',
      bounds.width - left + 'px',
    );
    viewport.style.setProperty(
      '--hover-height',
      bounds.height - top - bottom + 'px',
    );
    viewport.setAttribute('data-docs-hover', '');
  }
  viewport.addEventListener('pointerover', move);
  viewport.addEventListener('pointerleave', clear);
  viewport.addEventListener('click', clear);
  motion.addEventListener('change', clear);
  return () => {
    clear();
    viewport.removeEventListener('pointerover', move);
    viewport.removeEventListener('pointerleave', clear);
    viewport.removeEventListener('click', clear);
    motion.removeEventListener('change', clear);
  };
}

export function DocsNavigation() {
  const { locale, text } = useI18n();
  const zh = locale === 'zh-tw';
  const { open, setOpen, collapsed } = useSidebar();
  const mobile = useMediaQuery('(width < 768px)');
  const skip = useRef<HTMLAnchorElement>(null);

  const pathname = usePathname();
  useEffect(() => {
    // The TOC scroll container is replaced on navigation.
    const viewport = document.querySelector<HTMLElement>(
      '#nd-toc [role="none"]',
    )?.parentElement;
    if (viewport) return trackHover(viewport, '::before');
  }, [pathname]);

  // Fumadocs renders these controls internally without label props.
  useEffect(() => {
    const layout = document.getElementById('nd-docs-layout');
    if (!layout) return;
    const sidebar = document.getElementById(
      mobile ? 'nd-sidebar-mobile' : 'nd-sidebar',
    );
    const menu = document.querySelector<HTMLButtonElement>(
      controls.menu,
    );
    menu?.setAttribute('aria-expanded', String(open));
    menu?.setAttribute(
      'aria-label',
      zh ? '開啟側欄' : 'Open sidebar',
    );
    document
      .querySelectorAll(controls.search)
      .forEach((button) =>
        button.setAttribute('aria-label', text.search),
      );
    layout
      .querySelectorAll('button[data-collapsed]')
      .forEach((button) => {
        const expand = !button.closest('aside');
        button.setAttribute(
          'aria-label',
          expand
            ? zh
              ? '展開側欄'
              : 'Expand sidebar'
            : zh
              ? '收合側欄'
              : 'Collapse sidebar',
        );
      });
    sidebar
      ?.querySelector('[data-theme-toggle]')
      ?.setAttribute(
        'aria-label',
        zh ? '切換淺色與深色模式' : 'Toggle light and dark mode',
      );
    sidebar
      ?.querySelector('a[aria-label="GitHub"] svg')
      ?.setAttribute('aria-hidden', 'true');
    if (mobile && open && sidebar) {
      const language = sidebar.querySelector(
        'button[aria-haspopup="dialog"]',
      );
      language?.setAttribute(
        'aria-label',
        text.chooseLanguage + ' ' + language.textContent,
      );
    }
    if (!sidebar) return;
    const stopTracking = trackCurrentPage(sidebar);
    const viewport = sidebar.querySelector<HTMLElement>(
      '[data-radix-scroll-area-viewport]',
    );
    const stopHover = viewport && trackHover(viewport, '::after');
    return () => {
      stopTracking();
      stopHover?.();
    };
  }, [mobile, open, text, zh]);

  // Move keyboard focus to the visible counterpart when collapsing or expanding.
  useEffect(() => {
    if (
      document.activeElement?.matches(
        '#nd-docs-layout button[data-collapsed]',
      )
    ) {
      document
        .querySelector<HTMLButtonElement>(
          collapsed ? controls.expand : controls.collapse,
        )
        ?.focus();
    }
  }, [collapsed]);

  useEffect(() => {
    if (!mobile || !open) return;
    const panel = document.getElementById('nd-sidebar-mobile');
    const trigger = document.querySelector<HTMLButtonElement>(
      controls.menu,
    );
    if (!panel || !trigger) return;
    const close = panel.querySelector<HTMLButtonElement>(
      controls.close,
    );
    panel.setAttribute(
      'aria-label',
      zh ? '文件導覽' : 'Documentation navigation',
    );
    close?.setAttribute(
      'aria-label',
      zh ? '關閉側欄' : 'Close sidebar',
    );
    // Radix Presence mounts the panel hidden before starting its entrance.
    const frame = requestAnimationFrame(() =>
      close?.focus({ preventScroll: true }),
    );
    const background = [
      skip.current,
      document.getElementById('nd-subnav'),
      document.getElementById('nd-page'),
    ].filter((el) => !el?.inert);
    for (const el of background) if (el) el.inert = true;
    function dismiss(event: KeyboardEvent) {
      if (
        event.key === 'Escape' &&
        !event.defaultPrevented &&
        event.target instanceof Node &&
        panel?.contains(event.target)
      )
        setOpen(false);
    }
    panel.addEventListener('keydown', dismiss);
    return () => {
      cancelAnimationFrame(frame);
      panel.removeEventListener('keydown', dismiss);
      for (const el of background) if (el) el.inert = false;
      if (
        panel.contains(document.activeElement) ||
        document.activeElement === document.body
      )
        trigger.focus({ preventScroll: true });
    };
  }, [mobile, open, setOpen, zh]);

  return (
    <a ref={skip} className="docs-skip" href="#docs-content">
      {zh ? '跳到主要內容' : 'Skip to content'}
    </a>
  );
}
