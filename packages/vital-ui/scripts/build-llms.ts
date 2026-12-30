// Generates dist/llms.txt, the Vittal Design guide an agent reads before
// generating UI. Sources: support.yaml (the data-slot / data-* contract and
// the tokens) and rules.lock.yaml (the vittal-design-rules commit the contract
// follows; the rules are linked there, not copied).
// Edit the sources, not the output.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import { ruleLinkPath } from './rules-index.ts';

type Attribute = {
  on: string;
  values: string[];
  discouraged?: string[];
  default?: string;
  set?: string;
  note?: string;
};

type Component = {
  uiSdk: string | null;
  primitive?: string;
  figma: 'matched' | 'partial' | 'none';
  /** Figma nodes for people checking the styles; not written to llms.txt. */
  figmaLinks?: string[];
  slots: string[];
  attributes: Record<string, Attribute>;
  rules: string[];
  /** Behavior the styles already apply; the consumer doesn't add it. */
  styled?: string[];
  /** Example code for binding a Vittal Design primitive. */
  binding?: string;
  /** Design questions still open for this component. */
  pending?: string[];
};

type Support = {
  uiSdk: string;
  setup: {
    hosted: string;
    css: string[];
    perComponentCss: string;
    perComponentManifest: string;
    layers: string;
    darkMode: string;
    attributePlacement: string;
  };
  foundation: {
    color: Record<string, string[]>;
    radius: string[];
    shadow: string[];
    font: string[];
    type: Record<string, string>;
    spacing: string;
    icons: Record<string, string>;
  };
  components: Record<string, Component>;
};

type RulesIndex = {
  repo: string;
  commit: string;
  pending: number;
  files: { path: string; about: string | null }[];
};

const pkgDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// The exact @ui-sdk version the contract is tested with, for CDN URLs.
const uiSdkTested = (
  JSON.parse(
    readFileSync(resolve(pkgDir, 'package.json'), 'utf8'),
  ) as {
    devDependencies: Record<string, string>;
  }
).devDependencies['@ui-sdk/core'];

const read = (file: string): unknown =>
  parse(readFileSync(resolve(pkgDir, file), 'utf8'));
const support = read('support.yaml') as Support;
const rulesIndex = read('rules.lock.yaml') as RulesIndex;

const code = (value: string) => `\`${value}\``;
const list = (values: string[]) => values.map(code).join(', ');
const title = (name: string) =>
  name
    .split('-')
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join('');

const FIGMA = {
  matched: 'matched to the Figma components',
  partial:
    'partly defined in Figma; the rest follows the React reference',
  none: 'not in Figma; follows the React reference',
};

function attributeLine(name: string, attribute: Attribute): string {
  const values = attribute.values.map((value) =>
    value === '' ? '(present, no value)' : code(value),
  );
  const parts = [
    `- ${code(name)} on ${code(attribute.on)}: ${values.join(', ')}`,
  ];
  if (attribute.default)
    parts.push(`if omitted: ${attribute.default}`);
  if (attribute.set) parts.push(`set through the ${attribute.set}`);
  let line = parts.join('; ') + '.';
  if (attribute.note) line += ` ${attribute.note}.`;
  if (attribute.discouraged?.length) {
    line += ` Do not use ${list(attribute.discouraged)}.`;
  }
  return line;
}

function componentSection(
  name: string,
  component: Component,
): string {
  const lines = [`### ${title(name)}`, ''];
  if (component.uiSdk) {
    lines.push(
      `Behavior: ${code(`@ui-sdk/<framework>/${component.uiSdk}`)} (Web Components: ${code(`<ui-${component.uiSdk}>`)} from ${code(`@ui-sdk/web/${component.uiSdk}`)}).`,
    );
  } else if (component.primitive) {
    lines.push(
      `Behavior: ${code(component.primitive)}, bound with ${code('createParts')} from ${code('@ui-sdk/<framework>/primitive')}.`,
    );
  } else {
    lines.push(
      'Behavior: none. Write the markup yourself with these data-slot values.',
    );
  }
  lines.push(`Slots: ${list(component.slots)}.`);
  lines.push(`Design source: ${FIGMA[component.figma]}.`);
  const attributes = Object.entries(component.attributes);
  if (attributes.length) {
    lines.push('', 'Attributes:');
    for (const [attr, spec] of attributes)
      lines.push(attributeLine(attr, spec));
  }
  if (component.rules.length) {
    lines.push('', 'Rules:');
    for (const rule of component.rules) lines.push(`- ${rule}`);
  }
  if (component.styled?.length) {
    lines.push(
      '',
      `Already handled by the styles (don't add it yourself): ${component.styled.join('; ')}.`,
    );
  }
  if (component.pending?.length) {
    lines.push(
      '',
      'Not decided yet (follow the styles as they are; leave a TODO for design rather than inventing an answer):',
    );
    for (const item of component.pending) lines.push(`- ${item}`);
  }
  if (component.binding) {
    lines.push('', 'Binding:', '', '```ts', component.binding, '```');
  }
  return lines.join('\n');
}

const RULE_GROUPS: [string, (path: string) => boolean][] = [
  ['Page patterns', (path) => path.startsWith('patterns/')],
  ['Components', (path) => path.startsWith('components/')],
  ['Tokens and copy', (path) => !path.includes('/')],
];

// GitLab needs the actual blob path, while headings and labels use short names.
const rules = rulesIndex.files.map(({ path, about }) => ({
  path: ruleLinkPath(path) ?? path,
  blob: path,
  about,
}));
const ungrouped = rules.filter(
  ({ path }) => !RULE_GROUPS.some(([, matches]) => matches(path)),
);
if (ungrouped.length) {
  console.error(
    `build-llms: rule files not in a section: ${ungrouped.map(({ path }) => path).join(', ')}`,
  );
  process.exit(1);
}

const { setup, foundation, components } = support;
const entries = (record: Record<string, string>) =>
  Object.entries(record).filter(([key]) => !key.startsWith('$'));
const output = `# Vital UI (@fed/vital-ui)

> Vital UI is Vittal Design as a contract from data-slot and data-* attributes to styles. Render a component with any @ui-sdk binding (React, Svelte, Vue, Solid or Web Components), load the Vittal Design CSS, and set the data-* attributes listed here; it then looks like Vittal Design.

A step-by-step guide with full examples is in ${code('docs/integration-guide.md')} of this package.

Components listed below must follow their contract. Anything else may be built freely, but style it only with the Vittal Design tokens under "Foundation tokens". Never hard-code colors, radii, shadows or font families.

## Setup

- No install (any page, even a single HTML file): load ${code(`<link rel="stylesheet" href="${setup.hosted}tokens.css">`)} then ${code(`<link rel="stylesheet" href="${setup.hosted}styles.css">`)}. One component only: ${code(`${setup.hosted}styles/<component>.css`)}. For behavior, load each @ui-sdk/web custom element you use: ${code(`<script type="module" src="https://esm.sh/@ui-sdk/web@${uiSdkTested}/<component>"></script>`)}. ${code(`${setup.hosted}verify.js`)} checks a rendered page against the contract (${code('checkAttributes')}, ${code('slotStyles')}); ${code(`${setup.hosted}primitives.js`)} has the VD-only primitives.
- With a bundler: install the @ui-sdk binding for your framework (${code(support.uiSdk)}) and load once, in this order: ${list(setup.css)}. One component only: ${code(setup.perComponentCss)}. (${code('@fed/vital-ui')} isn't on npm yet; use the hosted files or the repository.)
- Per-component files: ${setup.perComponentManifest}
- Cascade layers: ${setup.layers}
- Dark mode: ${setup.darkMode}
- Attribute placement: ${setup.attributePlacement}
- Plain HTML: pure-style components work with markup alone; interactive ones need ${code('@ui-sdk/web')} custom elements.

## Foundation tokens

Use these CSS variables, as ${code('var(--token)')}, for anything not covered by a component.

${Object.entries(foundation.color)
  .map(([role, tokens]) => `- Color, ${role}: ${list(tokens)}`)
  .join('\n')}
- Radius: ${list(foundation.radius)}
- Shadow: ${list(foundation.shadow)}
- Font family: ${list(foundation.font)}
${entries(foundation.type)
  .map(([role, value]) => `- Type, ${role}: ${code(value)}`)
  .join('\n')}
- Spacing: ${foundation.spacing}

### Icons

${entries(foundation.icons)
  .map(
    ([key, value]) =>
      `- ${key[0].toUpperCase() + key.slice(1)}: ${value}`,
  )
  .join('\n')}

## Components

${Object.entries(components)
  .map(([name, component]) => componentSection(name, component))
  .join('\n\n')}

## Design rules

How screens should look and behave (page patterns, which component to pick, layout, copy) is in vittal-design-rules (${rulesIndex.repo}). The contract follows commit ${code(rulesIndex.commit.slice(0, 8))}; the links below open each file at that commit. Read only what the task needs: the page pattern first, then the components you use. Rules marked 待定, 待確認 or 草案 are not decided; don't invent an answer, leave a TODO for design.

The rules are written for the React registry. Read them for this contract like this:

- A name in a rule is the contract component of the same name above. ${code('DropdownMenu')} is ${code('menu')}. Map each prop to the attribute in that section, and omit an attribute when the rule uses its default:
  - ${code('variant="default"')} is the solid button: omit ${code('data-variant')}. ${code('data-variant="default"')} means the same and is accepted too.
  - ${code('variant="ghost"')} or ${code('variant="text"')} is ${code('data-variant="ghost"')} or ${code('data-variant="text"')}.
  - ${code('theme="primary"')} is ${code('data-theme="primary"')}, and the same for every other theme name.
  - ${code('size="lg"')}, ${code('size="icon-md"')} or ${code('size="icon-lg"')} is that ${code('data-size')}. Omit ${code('data-size')} for ${code('md')}.
- A Tailwind token class is the CSS variable of the same name under "Foundation tokens": ${code('text-h1')} is ${code('font-size: var(--text-h1); line-height: var(--text-h1--line-height)')}, ${code('bg-app-canvas')} is ${code('background: var(--app-canvas)')}, ${code('shadow-base')} is ${code('box-shadow: var(--shadow-base)')}.
- Skip install steps, ${code('className')} workarounds and notes about React defaults; the contract's CSS already follows the decisions.
- If a rule and the contract above disagree, follow the rule and report the difference.

${RULE_GROUPS.map(
  ([heading, prefix]) =>
    `### ${heading}\n\n` +
    rules
      .filter(({ path }) => prefix(path))
      .map(
        ({ path, blob, about }) =>
          `- [${path}](${rulesIndex.repo}/-/blob/${rulesIndex.commit}/${blob})${about ? `: ${about}` : ''}`,
      )
      .join('\n'),
).join('\n\n')}
`;

const target = resolve(pkgDir, 'dist/llms.txt');
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, output);
