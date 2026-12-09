// The component pages (demo/components): one plain HTML page per component
// in support.yaml, showing each of its slots, attribute values and states.
// This script adds the page header from support.yaml and runs the same
// checks as test/components.test.ts in the browser: every VD data-* value is
// allowed, and every declared slot and value appears on the page.
// index.html has no component; there it lists every component instead.
import { parse } from 'yaml';
import {
  type AttributeIssue,
  type ContractComponent,
  checkAttributes,
  uncovered,
} from '../../src/verify';
import supportYaml from '../../support.yaml?raw';
import './gallery.css';

type Entry = ContractComponent & {
  uiSdk: string | null;
  primitive?: string;
  figma: 'matched' | 'partial' | 'none';
  figmaLinks?: string[];
  rules?: string[];
  pending?: string[];
};

const components = (
  parse(supportYaml) as { components: Record<string, Entry> }
).components;

/** Components with a page: the HTML files next to this script. */
const pages = new Set(
  Object.keys(import.meta.glob('./*.html', { query: '?raw' }))
    .map((path) => path.slice(2, -'.html'.length))
    .filter((name) => name !== 'index'),
);

const REASONS: Record<AttributeIssue['reason'], string> = {
  'not-in-contract': '不在 contract 裡',
  discouraged: '不建議',
  'unknown-slot': '沒有元件宣告這個 slot（打錯字？）',
  'unknown-attribute':
    'contract 和 @ui-sdk 都沒有這個屬性（打錯字？）',
};

const FIGMA = {
  matched: 'Figma 有原件，已比對',
  partial: 'Figma 部分有，其他依 rules／src-v2',
  none: 'Figma 沒有，依 rules／src-v2',
};

const el = <K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Partial<HTMLElementTagNameMap[K]> = {},
  ...children: (Node | string)[]
) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

const list = (items: string[]) =>
  el('ul', {}, ...items.map((item) => el('li', {}, item)));

const notes = (title: string, items: string[] = []) =>
  items.length
    ? el(
        'details',
        { className: 'cg-notes' },
        el('summary', {}, `${title}（${items.length}）`),
        list(items),
      )
    : '';

function componentPage(main: HTMLElement, name: string) {
  const entry = components[name];
  if (!entry) {
    main.prepend(el('p', {}, `support.yaml 裡沒有 ${name}`));
    return;
  }
  document.title = `${name}：Vital UI`;

  // Values: every component on the page (a table holds checkboxes and
  // tags too). Coverage: this component's slots and values.
  const attributes = checkAttributes(main, components, {
    strict: true,
  });
  const missing = uncovered(main, entry);
  const failed = attributes.issues.length > 0 || missing.length > 0;
  const checks = el(
    'div',
    { className: 'cg-checks' },
    el('strong', {}, failed ? '檢查沒通過' : '檢查通過'),
    el(
      'div',
      {},
      `data-* 值：檢查 ${attributes.checked} 個，${attributes.issues.length} 個問題`,
    ),
    attributes.issues.length
      ? list(
          attributes.issues.map(
            (issue) =>
              `${issue.slot} ${issue.attribute}="${issue.value}"：${REASONS[issue.reason]}`,
          ),
        )
      : '',
    el(
      'div',
      {},
      missing.length
        ? `頁面還沒展示（${missing.length}）：`
        : `覆蓋率：support.yaml 宣告的 ${entry.slots.length} 個 slot 和所有 data-* 值都有展示`,
    ),
    missing.length ? list(missing) : '',
  );
  if (failed) checks.dataset.failed = '';

  const figma = entry.figmaLinks?.length
    ? el(
        'span',
        {},
        'Figma：',
        ...entry.figmaLinks.flatMap((url, i) => [
          i ? '、' : '',
          el(
            'a',
            { href: url, target: '_blank', rel: 'noreferrer' },
            url.match(/node-id=([\d-]+)/)?.[1] ?? url,
          ),
        ]),
      )
    : '';

  main.prepend(
    el(
      'header',
      { className: 'cg-head' },
      el(
        'a',
        { className: 'cg-back', href: './index.html' },
        '← 全部元件',
      ),
      el('h1', {}, name),
      el(
        'p',
        { className: 'cg-meta' },
        el('span', {}, FIGMA[entry.figma]),
        el(
          'span',
          {},
          entry.uiSdk
            ? `@ui-sdk：${entry.uiSdk}`
            : entry.primitive
              ? `VD primitive：${entry.primitive}`
              : '純 markup，沒有 @ui-sdk 元件',
        ),
        figma,
      ),
      checks,
      notes('規則', entry.rules),
      notes('待決定', entry.pending),
    ),
  );
}

function indexPage(main: HTMLElement) {
  const names = Object.keys(components);
  main.append(
    el(
      'header',
      { className: 'cg-head' },
      el('h1', {}, 'Vital UI 元件'),
      el(
        'p',
        { className: 'cg-meta' },
        `support.yaml 有 ${names.length} 個元件，${names.filter((name) => pages.has(name)).length} 個有元件頁。每頁用 plain HTML 寫，打開時檢查 data-* 值和覆蓋率。`,
      ),
    ),
    el(
      'table',
      { className: 'cg-index' },
      el(
        'thead',
        {},
        el(
          'tr',
          {},
          ...['元件', 'Figma', '行為', '待決定'].map((label) =>
            el('th', {}, label),
          ),
        ),
      ),
      el(
        'tbody',
        {},
        ...names.map((name) => {
          const entry = components[name];
          return el(
            'tr',
            {},
            el(
              'td',
              {},
              pages.has(name)
                ? el('a', { href: `./${name}.html` }, name)
                : `${name}（還沒有頁面）`,
            ),
            el('td', {}, entry.figma),
            el(
              'td',
              {},
              entry.uiSdk
                ? `@ui-sdk ${entry.uiSdk}`
                : (entry.primitive ?? 'markup'),
            ),
            el('td', {}, String(entry.pending?.length ?? 0)),
          );
        }),
      ),
    ),
  );
}

const main = document.querySelector<HTMLElement>('main.cg-page')!;
// Native indeterminate is a DOM property, not an HTML attribute.
for (const input of main.querySelectorAll<HTMLInputElement>(
  'input[type="checkbox"][data-indeterminate]',
))
  input.indeterminate = true;
const name = document.body.dataset.component;
if (name) componentPage(main, name);
else indexPage(main);
