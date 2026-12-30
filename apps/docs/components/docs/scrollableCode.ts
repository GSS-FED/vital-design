// Only add a tab stop if the code actually needs keyboard scrolling.
// Watch the inner content too, since fonts and command tabs can change its size.
export function scrollableCode(viewport: HTMLElement | null) {
  if (!viewport) return;
  const frame = viewport.closest<HTMLElement>(
    'figure.docs-code, .docs-command, [role="tabpanel"]',
  );
  let timer: number | undefined;
  function updateEdges(el: HTMLElement) {
    // Overlay scrollbars can stay hidden even on hover.
    const overflow = el.scrollWidth - el.clientWidth;
    if (frame) {
      const overlay =
        overflow > 1 && el.offsetHeight === el.clientHeight;
      frame.toggleAttribute('data-scroll-hint', overlay);
      if (overlay) {
        frame.style.setProperty(
          '--thumb-width',
          (el.clientWidth / el.scrollWidth) * 100 + '%',
        );
        frame.style.setProperty(
          '--thumb-position',
          (el.scrollLeft / overflow) * 100 + '%',
        );
      }
    }
    el.toggleAttribute('data-more-left', el.scrollLeft > 1);
    el.toggleAttribute(
      'data-more-right',
      el.scrollWidth - el.clientWidth - el.scrollLeft > 1,
    );
  }
  function onScroll(this: HTMLElement) {
    updateEdges(this);
    this.setAttribute('data-scrolling', '');
    window.clearTimeout(timer);
    timer = window.setTimeout(
      () => this.removeAttribute('data-scrolling'),
      700,
    );
  }
  viewport.addEventListener('scroll', onScroll);
  const observer = new ResizeObserver(() => {
    updateEdges(viewport);
    if (
      viewport.scrollWidth > viewport.clientWidth ||
      viewport.scrollHeight > viewport.clientHeight
    ) {
      viewport.tabIndex = 0;
    } else {
      viewport.removeAttribute('tabindex');
    }
  });
  observer.observe(viewport);
  if (viewport.firstElementChild)
    observer.observe(viewport.firstElementChild);
  return () => {
    observer.disconnect();
    viewport.removeEventListener('scroll', onScroll);
    window.clearTimeout(timer);
  };
}
