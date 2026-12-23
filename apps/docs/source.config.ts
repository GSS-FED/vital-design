import { rehypeCodeDefaultOptions } from 'fumadocs-core/mdx-plugins';
import { defineConfig, defineDocs } from 'fumadocs-mdx/config';
import type { Root } from 'mdast';
import rehypePrettyCode from 'rehype-pretty-code';
import type { Options } from 'rehype-pretty-code';
import { visit } from 'unist-util-visit';

const prettyCodeOptions: Options = {
  theme: {
    light: 'github-light',
    dark: 'github-dark',
  },
  keepBackground: false,
};

// Transformer: walk the post-shiki tree, reconstruct the raw code from
// tokenized text nodes, and stamp data-* props on the parent <pre>. Runs
// AFTER rehype-pretty-code, so we can't rely on a single text child.
function rehypeCodeAnnotation() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function collectText(node: any): string {
    if (node.type === 'text') return node.value;
    if (!Array.isArray(node.children)) return '';
    return (
      node.children
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map((c: any) => collectText(c))
        .join('')
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (tree: any) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    visit(tree, 'element', (node: any) => {
      if (node.tagName !== 'pre') return;
      const code = node.children?.find(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (c: any) => c.type === 'element' && c.tagName === 'code',
      );
      if (!code) return;
      // After pretty-code, code has tokenized line/span children. We
      // reconstruct the raw text by walking them. Lines are usually wrapped
      // in <span data-line>; collectText flattens to a single string with
      // newlines preserved because each line span gets its own break.
      const raw: string = collectText(code).trimEnd();
      if (!raw) return;

      node.properties = node.properties ?? {};
      node.properties['data-raw'] = raw;

      const trimmed = raw.trim();
      if (trimmed.startsWith('npm ') || trimmed.startsWith('npx ')) {
        const yarn = raw
          .replace(/^npm install -D /gm, 'yarn add -D ')
          .replace(/^npm install /gm, 'yarn add ')
          .replace(/^npx /gm, 'yarn dlx ');
        const pnpm = raw
          .replace(/^npm install -D /gm, 'pnpm add -D ')
          .replace(/^npm install /gm, 'pnpm add ')
          .replace(/^npx /gm, 'pnpm dlx ');
        const bun = raw
          .replace(/^npm install -D /gm, 'bun add -D ')
          .replace(/^npm install /gm, 'bun add ')
          .replace(/^npx /gm, 'bunx ');

        node.properties['data-npm'] = raw;
        node.properties['data-yarn'] = yarn;
        node.properties['data-pnpm'] = pnpm;
        node.properties['data-bun'] = bun;
      }
    });
  };
}

// Keep narrow cards in sync with the actual localized Markdown headings.
const columnRoles = new Map([
  ['Part', 'part'],
  ['Prop', 'prop'],
  ['Field', 'field'],
  ['欄位', 'field'],
  ['Method', 'method'],
  ['方法', 'method'],
  ['Option', 'option'],
  ['選項', 'option'],
  ['Type', 'type'],
  ['型別', 'type'],
  ['Default', 'default'],
  ['預設值', 'default'],
  ['Description', 'description'],
  ['說明', 'description'],
  ['Signature', 'signature'],
  ['簽章', 'signature'],
]);

// Keep short lookup pairs side by side. For longer references the first
// column names each entry, with the remaining headings repeated beside it.
const compactPairs = new Set([
  'Size',
  '尺寸',
  'Need',
  '需求',
  'Key',
  '按鍵',
  'Stack',
  '技術棧',
  'Variant',
  'Old item',
  '舊 item',
  'Path',
  '位置',
]);

function remarkDocsTables() {
  return (tree: Root) => {
    visit(tree, 'table', (table) => {
      const headers = table.children[0].children.map((cell) => {
        const label = cell.children
          .map((child) => ('value' in child ? child.value : ''))
          .join('')
          .trim();
        return { label, role: columnRoles.get(label) };
      });
      const api =
        headers.length >= 3 &&
        headers.some(
          ({ role }) =>
            role === 'prop' ||
            role === 'field' ||
            role === 'method' ||
            role === 'option',
        );
      if (!api) {
        const name = headers[0]?.label;
        if (
          headers.length < 2 ||
          headers.slice(1).some(({ label }) => !label)
        )
          return;
        if (headers.length === 2 && compactPairs.has(name)) return;
        // The migration guide renders its own expandable five-column mapping.
        if (headers.length === 5 && name.startsWith('v0 ')) return;

        const data = (table.data ??= {});
        data.hProperties = {
          ...data.hProperties,
          'data-reference': '',
        };
      }

      for (const row of table.children) {
        row.children.forEach((cell, index) => {
          const header = headers[index];
          if (!header) return;
          const data = (cell.data ??= {});
          data.hProperties = {
            ...data.hProperties,
            ...(api
              ? {
                  'data-api-column': header.role ?? 'other',
                  'data-api-label': header.label,
                }
              : { 'data-column-label': header.label }),
          };
        });
      }
    });
  };
}

export const docs = defineDocs({
  dir: 'content/docs',
});

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [remarkDocsTables],
    rehypeCodeOptions: {
      ...rehypeCodeDefaultOptions,
      transformers: [
        ...(rehypeCodeDefaultOptions.transformers ?? []),
        {
          name: 'docs:code-language',
          pre(node) {
            node.properties['data-language'] = this.options.lang;
          },
        },
      ],
    },
    rehypePlugins: [
      [rehypePrettyCode, prettyCodeOptions],
      rehypeCodeAnnotation,
    ],
  },
});
