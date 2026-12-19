// Only add a tab stop if the code actually needs keyboard scrolling.
// Watch the inner content too, since fonts and command tabs can change its size.
export function scrollableCode(viewport: HTMLElement | null) {
  if (!viewport) return;
  const observer = new ResizeObserver(() => {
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
  return () => observer.disconnect();
}
