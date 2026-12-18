import { type Config, transform } from '@svgr/core';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizeIconPaint } from './icon-paint';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SOURCE_DIR = join(ROOT, 'src-v2/icons/_source');
const OUT_DIR = join(ROOT, 'src-v2/icons');

const SOURCE_FOLDERS = ['custom', 'fontawesome'] as const;

function kebabToPascal(name: string): string {
  return name
    .split('-')
    .map((p) =>
      p.length === 0 ? p : p[0].toUpperCase() + p.slice(1),
    )
    .join('');
}

function componentName(svgFile: string): string {
  const base = svgFile.replace(/\.svg$/, '');
  return `${kebabToPascal(base)}Icon`;
}

const svgrTemplate: Config['template'] = (variables, { tpl }) => {
  return tpl`
${variables.imports};

export const ${variables.componentName} = (props: SVGProps<SVGSVGElement>) => (
  ${variables.jsx}
);
`;
};

const svgrConfig: Config = {
  jsxRuntime: 'automatic',
  typescript: true,
  expandProps: 'end',
  template: svgrTemplate,
  plugins: ['@svgr/plugin-svgo', '@svgr/plugin-jsx'],
  svgProps: {
    width: '1em',
    height: '1em',
    'aria-hidden': 'true',
  },
  svgoConfig: {
    multipass: true,
    plugins: [
      // Rewrite paint before preset-default, which may drop or merge the
      // source's paint attributes before this plugin sees them.
      normalizeIconPaint,
      {
        name: 'preset-default',
        params: {
          overrides: {
            mergePaths: false,
            removeUselessStrokeAndFill: false,
            convertPathData: false,
          },
        },
      },
      'removeDimensions',
      {
        name: 'removeAttrs',
        params: { attrs: ['data-.*', '(class|id)'] },
      },
    ],
  },
};

type Entry = { svgPath: string; svgFile: string; component: string };

/**
 * Old component names that already shipped in the registry. Each is
 * generated as a deprecated re-export of its replacement, so code that
 * still imports the old name keeps working.
 */
const DEPRECATED_ALIASES: Record<string, string> = {
  CaretDownIcon: 'CaretDownSolidIcon',
  CaretUpIcon: 'CaretUpSolidIcon',
  InfoIcon: 'CircleInfoIcon',
  SquareArrowOutUpRightIcon: 'ArrowUpRightFromSquareIcon',
};

async function writeAliases(): Promise<string[]> {
  const names = Object.keys(DEPRECATED_ALIASES).sort();
  for (const alias of names) {
    const target = DEPRECATED_ALIASES[alias];
    await writeFile(
      join(OUT_DIR, `${alias}.tsx`),
      `import { ${target} } from './${target}';\n\n` +
        `/** @deprecated Use \`${target}\`. */\n` +
        `export const ${alias} = ${target};\n`,
      'utf8',
    );
  }
  return names;
}

async function listSources(): Promise<Entry[]> {
  const entries: Entry[] = [];
  for (const folder of SOURCE_FOLDERS) {
    const dir = join(SOURCE_DIR, folder);
    const files: string[] = await readdir(dir).catch(
      () => [] as string[],
    );
    for (const svgFile of files.filter((f) => f.endsWith('.svg'))) {
      entries.push({
        svgPath: join(dir, svgFile),
        svgFile,
        component: componentName(svgFile),
      });
    }
  }
  entries.sort((a, b) => a.component.localeCompare(b.component));
  return entries;
}

async function generateIcon(entry: Entry): Promise<Entry | null> {
  const svg = await readFile(entry.svgPath, 'utf8');
  if (svg.trim() === '') {
    console.warn(`Skip empty SVG ${relative(ROOT, entry.svgPath)}`);
    return null;
  }
  const tsx = await transform(svg, svgrConfig, {
    componentName: entry.component,
  }).catch((error: Error) => {
    throw new Error(
      `${relative(ROOT, entry.svgPath)}: ${error.message}`,
    );
  });
  const outPath = join(OUT_DIR, `${entry.component}.tsx`);
  await writeFile(outPath, tsx, 'utf8');
  return entry;
}

async function writeBarrels(entries: Entry[], aliases: string[]) {
  const sorted = [
    ...entries.map((e) => e.component),
    ...aliases,
  ].sort((a, b) => a.localeCompare(b));
  const indexLines = sorted.map(
    (name) => `export { ${name} } from './${name}';`,
  );
  await writeFile(
    join(OUT_DIR, 'index.tsx'),
    indexLines.join('\n') + '\n',
    'utf8',
  );
}

async function main() {
  const entries = await listSources();
  if (entries.length === 0) {
    console.error('No SVG sources found in', SOURCE_DIR);
    process.exit(1);
  }
  const generated = (
    await Promise.all(entries.map(generateIcon))
  ).filter((entry): entry is Entry => entry != null);
  const aliases = await writeAliases();
  await writeBarrels(generated, aliases);
  console.log(`Generated ${generated.length} icons:`);
  for (const entry of generated) {
    console.log(`  src-v2/icons/${entry.component}.tsx`);
  }
  for (const alias of aliases) {
    console.log(`  src-v2/icons/${alias}.tsx (deprecated alias)`);
  }
  console.log(`  src-v2/icons/index.tsx`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
