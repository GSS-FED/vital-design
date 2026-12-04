// The docs page embeds each demo in a same-origin iframe; follow its theme.
import './frame.css';
import './screen.css';

export function followDocsTheme() {
  if (window.parent === window) return;
  const docs = window.parent.document.documentElement;
  const sync = () =>
    document.documentElement.classList.toggle(
      'dark',
      docs.classList.contains('dark'),
    );
  sync();
  new MutationObserver(sync).observe(docs, {
    attributes: true,
    attributeFilter: ['class'],
  });
}
