// Generates dist/llms.txt, the Vital Design guide an agent reads before
// generating UI. Sources: support.yaml (the component contract) and
// guidelines.yaml (explicit Figma rules; their node IDs are left out here).
// Edit the sources, not the output.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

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
  slots: string[];
  attributes: Record<string, Attribute>;
  rules: string[];
  /** Behavior the styles already apply; the consumer doesn't add it. */
  styled?: string[];
  /** Example code for binding a Vital Design primitive. */
  binding?: string;
};

type Support = {
  uiSdk: string;
  setup: {
    hosted: string;
    css: string[];
    perComponentCss: string;
    darkMode: string;
    attributePlacement: string;
  };
  foundation: {
    color: Record<string, string[]>;
    radius: string[];
    shadow: string[];
    font: string[];
    spacing: string;
    icons: Record<string, string>;
  };
  components: Record<string, Component>;
};

type Rule = { rule: string; figma: string };

type Guidelines = {
  principles: Rule[];
  foundations: Record<string, Rule[]>;
  choose: Rule[];
  components: Record<string, Rule[]>;
  layout: Rule[];
  patterns: Rule[];
  writing: Rule[];
  undefined: string[];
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
const guidelines = read('guidelines.yaml') as Guidelines;
const bullets = (rules: Rule[]) =>
  rules.map(({ rule }) => `- ${rule}`).join('\n');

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
  const rules = [
    ...component.rules,
    ...(guidelines.components[name] ?? []).map(({ rule }) => rule),
  ];
  if (rules.length) {
    lines.push('', 'Rules:');
    for (const rule of rules) lines.push(`- ${rule}`);
  }
  if (component.styled?.length) {
    lines.push(
      '',
      `Already handled by the styles (don't add it yourself): ${component.styled.join('; ')}.`,
    );
  }
  if (component.binding) {
    lines.push('', 'Binding:', '', '```ts', component.binding, '```');
  }
  return lines.join('\n');
}

const { setup, foundation, components } = support;
const entries = (record: Record<string, string>) =>
  Object.entries(record).filter(([key]) => !key.startsWith('$'));
const output = `# Vital Design contract (@fed/vital-contract)

> Vital Design is a contract from data-slot and data-* attributes to styles. Render a component with any @ui-sdk binding (React, Svelte, Vue, Solid or Web Components), load the Vital Design CSS, and set the data-* attributes listed here; it then looks like Vital Design.

A step-by-step guide with full examples is in ${code('docs/integration-guide.md')} of this package.

Components listed below must follow their contract. Anything else may be built freely, but style it only with the Vital Design tokens under "Foundation tokens". Never hard-code colors, radii, shadows or font families.

## Setup

- No install (any page, even a single HTML file): load ${code(`<link rel="stylesheet" href="${setup.hosted}tokens.css">`)} then ${code(`<link rel="stylesheet" href="${setup.hosted}styles.css">`)}. One component only: ${code(`${setup.hosted}styles/<component>.css`)}. For behavior, load each @ui-sdk/web custom element you use: ${code(`<script type="module" src="https://esm.sh/@ui-sdk/web@${uiSdkTested}/<component>"></script>`)}. ${code(`${setup.hosted}verify.js`)} checks a rendered page against the contract (${code('checkAttributes')}, ${code('slotStyles')}); ${code(`${setup.hosted}primitives.js`)} has the VD-only primitives.
- With a bundler: install the @ui-sdk binding for your framework (${code(support.uiSdk)}) and load once, in this order: ${list(setup.css)}. One component only: ${code(setup.perComponentCss)}. (${code('@fed/vital-contract')} isn't on npm yet; use the hosted files or the repository.)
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
- Spacing: ${foundation.spacing}

### Icons

${entries(foundation.icons)
  .map(
    ([key, value]) =>
      `- ${key[0].toUpperCase() + key.slice(1)}: ${value}`,
  )
  .join('\n')}

## Principles

${bullets(guidelines.principles)}

## Foundation rules

${Object.entries(guidelines.foundations)
  .map(([topic, rules]) => `### ${title(topic)}\n\n${bullets(rules)}`)
  .join('\n\n')}

## Choosing a component

${bullets(guidelines.choose)}

## Components

${Object.entries(components)
  .map(([name, component]) => componentSection(name, component))
  .join('\n\n')}

## Not in the contract yet

No VD styles for these; build them with the tokens and follow these rules.

${Object.entries(guidelines.components)
  .filter(([name]) => !(name in components))
  .map(([name, rules]) => `### ${title(name)}\n\n${bullets(rules)}`)
  .join('\n\n')}

## Layout

${bullets(guidelines.layout)}

## Patterns

${bullets(guidelines.patterns)}

## Writing

${bullets(guidelines.writing)}

## Not decided

${guidelines.undefined.map((item) => `- ${item}`).join('\n')}
`;

const target = resolve(pkgDir, 'dist/llms.txt');
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, output);
