// Prepares the experimental Vital Contract page (content/docs/experimental):
// - copies the package's dist/host (CSS, ES modules, llms.txt, support.yaml,
//   guidelines.yaml) to public/vital-contract/v0/, so pages and agents can
//   load the contract by URL without installing it;
// - writes components/contract/__data__.ts: the demo sources with Shiki
//   highlighting, and the component list from support.yaml.
// The live demos themselves are built by the package (pnpm run build:demo)
// into public/vital-contract/demo/. `pnpm contract:build` runs all of it.
import {
  cpSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { codeToHtml } from 'shiki';
import { Document, parse, stringify, visit } from 'yaml';

const docsDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkgDir = join(
  docsDir,
  '..',
  '..',
  'packages',
  'vital-contract',
);

// The contract by URL, versioned so a breaking change can move to v1 while
// pages and agents keep loading v0: the package builds it into dist/host.
const hostDir = join(docsDir, 'public', 'vital-contract', 'v0');
rmSync(hostDir, { recursive: true, force: true });
cpSync(join(pkgDir, 'dist', 'host'), hostDir, { recursive: true });

const demos = {
  react: { file: 'react/NotificationSettings.tsx', lang: 'tsx' },
  svelte: {
    file: 'svelte/NotificationSettings.svelte',
    lang: 'svelte',
  },
  web: { file: 'web/NotificationSettings.html', lang: 'html' },
  css: { file: 'screen.css', lang: 'css' },
} as const;

const sources = Object.fromEntries(
  await Promise.all(
    Object.entries(demos).map(async ([key, { file, lang }]) => {
      const source = readFileSync(
        join(pkgDir, 'demo', file),
        'utf8',
      ).trimEnd();
      // Same dual themes as MDX code fences (source.config.ts).
      const html = await codeToHtml(source, {
        lang,
        themes: { light: 'github-light', dark: 'github-dark' },
        defaultColor: false,
      });
      return [key, { file, lang, source, html }] as const;
    }),
  ),
);

type Component = {
  uiSdk: string | null;
  primitive?: string;
  figma: 'matched' | 'partial' | 'none';
  slots: string[];
  attributes?: Record<
    string,
    {
      on: string;
      values: string[];
      discouraged?: string[];
      default?: string;
    }
  >;
};
const support = parse(
  readFileSync(join(pkgDir, 'support.yaml'), 'utf8'),
) as { components: Record<string, Component> };

const components = Object.entries(support.components).map(
  ([name, { uiSdk, primitive, figma }]) => ({
    id: name,
    name: name
      .split('-')
      .map((word) => word[0].toUpperCase() + word.slice(1))
      .join(' '),
    behavior: uiSdk
      ? `@ui-sdk/*/${uiSdk}`
      : primitive
        ? `VD primitive (${primitive.split('#')[1]})`
        : null,
    figma,
  }),
);

// The showcase page (/zh-tw/showcase) checks pages live against the
// contract, and follows Button from Figma to CSS.
const contract = Object.fromEntries(
  Object.entries(support.components).map(
    ([name, { slots, attributes = {} }]) => [
      name,
      {
        slots,
        attributes: Object.fromEntries(
          Object.entries(attributes).map(
            ([
              attribute,
              { on, values, discouraged, default: fallback },
            ]) => [
              attribute,
              { on, values, discouraged, default: fallback },
            ],
          ),
        ),
      },
    ],
  ),
);

type Rule = { rule: string; figma: string };
const guidelines = parse(
  readFileSync(join(pkgDir, 'guidelines.yaml'), 'utf8'),
) as Record<string, unknown> & { undefined: string[] };
const rules: Rule[] = [];
const collect = (value: unknown): void => {
  if (Array.isArray(value))
    for (const item of value)
      if (item && typeof item === 'object' && 'rule' in item)
        rules.push(item as Rule);
      else collect(item);
  else if (value && typeof value === 'object')
    for (const item of Object.values(value)) collect(item);
};
for (const [section, value] of Object.entries(guidelines))
  if (section !== 'undefined') collect(value);

const llms = readFileSync(join(pkgDir, 'dist', 'llms.txt'), 'utf8');
const notDecided = (
  /## Not decided\n([\s\S]*?)(\n## |$)/.exec(llms)?.[1] ?? ''
)
  .split('\n')
  .filter((line) => line.startsWith('- ')).length;

const buttonRule = rules.find(({ rule }) =>
  rule.includes('Max one primary'),
)!;
const button = support.components.button;
const buttonCss = readFileSync(
  join(pkgDir, 'src', 'styles', 'button.css'),
  'utf8',
);
const trace = {
  guideline: stringify({ choose: [buttonRule] }, { lineWidth: 36 }),
  support: (() => {
    const doc = new Document({
      button: {
        uiSdk: button.uiSdk,
        figma: button.figma,
        attributes: {
          'data-theme': {
            values: button.attributes!['data-theme'].values,
          },
          'data-size': {
            values: button.attributes!['data-size'].values,
          },
        },
      },
    });
    visit(doc, {
      Seq(_, node) {
        node.flow = true;
      },
    });
    return doc.toString({
      lineWidth: 0,
      flowCollectionPadding: false,
    });
  })(),
  css: `[data-slot='button'] {\n${/^ {4}&\[data-size='lg'\] \{[\s\S]*?^ {4}\}/m
    .exec(buttonCss)![0]
    .replace(/^ {2}/gm, '')}\n}`,
  figma: buttonRule.figma,
};

// The agent's blind-test page: count hard-coded hex colors in its source.
const agentDir = join(pkgDir, 'demo', 'showcase', 'agent');
const agentHexColors = (
  readdirSync(agentDir, { recursive: true }) as string[]
)
  .filter((file) => /\.(svelte|ts|css)$/.test(file))
  .flatMap(
    (file) =>
      readFileSync(join(agentDir, file), 'utf8').match(
        /#[0-9a-f]{3,8}\b/gi,
      ) ?? [],
  ).length;

const outDir = join(docsDir, 'components', 'contract');
mkdirSync(outDir, { recursive: true });
writeFileSync(
  join(outDir, '__data__.ts'),
  `// Auto-generated by scripts/vital-contract.mts. Run \`pnpm contract:build\` to regenerate.\n\n` +
    `export const demoSources = ${JSON.stringify(sources, null, 2)} as const;\n\n` +
    `export const contractComponents: {\n  id: string;\n  name: string;\n  behavior: string | null;\n  figma: 'matched' | 'partial' | 'none';\n}[] = ${JSON.stringify(components, null, 2)};\n\n` +
    `export const contract: import('../../../../packages/vital-contract/src/verify').Contract = ${JSON.stringify(contract, null, 2)};\n\n` +
    `export const contractStats = ${JSON.stringify({ components: components.length, rules: rules.length, notDecided })} as const;\n\n` +
    `export const buttonTrace = ${JSON.stringify(trace, null, 2)} as const;\n\n` +
    `export const agentHexColors = ${agentHexColors};\n`,
);

console.log(
  `vital-contract: ${components.length} components, agent files in public/vital-contract/`,
);
