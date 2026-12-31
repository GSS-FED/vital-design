#!/usr/bin/env node
// Plain JS shipped to consumer projects with no dependencies, so values are
// untyped and the type-aware no-unsafe-* rules flag every access.

/* oxlint-disable typescript/no-unsafe-argument, typescript/no-unsafe-assignment, typescript/no-unsafe-call, typescript/no-unsafe-member-access, typescript/no-unsafe-return */
// vd-doctor: checks that Vittal Design is set up the way the registry
// expects. Lint checks source lines; this checks the project: settings,
// versions, installed files, and workarounds newer VD made unnecessary.
// Runs on Node 18+ without dependencies and checks the Vite preset’s Node range.
//
//   node scripts/vd-doctor.mjs [--json] [--verbose] [--offline] [--pack <file>]... [--url <page>]
//
// --verbose   list each VD file that differs from the registry, and files in
//             VD's folders that no registry item ships
// --offline   skip the checks that fetch the registry
// --pack      also run a check pack from a file (same shape as the packs below)
// --url       page for packs that check the rendered UI
//
// Exits 1 when a check reports an error.
import {
  existsSync,
  readFileSync,
  readdirSync,
  realpathSync,
  statSync,
} from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// VD_DOCTOR_REGISTRY points the doctor at another copy of the registry, so
// the registry smoke test can check a project against its local build.
const OFFICIAL =
  process.env.VD_DOCTOR_REGISTRY ??
  'https://vittal.design/r/{name}.json';
const args = process.argv.slice(2);
const valuesOf = (flag) =>
  args.flatMap((a, i) =>
    a === flag && args[i + 1] ? [args[i + 1]] : [],
  );
const root = process.cwd();

// ---------- ctx: what every check reads ----------
const abs = (p) => path.join(root, p);
const readIf = (p) =>
  existsSync(abs(p)) ? readFileSync(abs(p), 'utf8') : null;
const readJson = (p) => {
  const text = readIf(p);
  return text ? JSON.parse(text) : null;
};

const SKIP_DIRS = new Set([
  'node_modules',
  'dist',
  'build',
  'out',
  '.next',
]);
function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name) || name.startsWith('.')) continue;
    const p = path.join(dir, name);
    let stat;
    try {
      stat = statSync(p);
    } catch {
      continue; // a symlink whose target is gone
    }
    if (stat.isDirectory()) walk(p, out);
    else out.push(path.relative(root, p).split(path.sep).join('/'));
  }
  return out;
}

// '@/' is src/ in Vite projects and in Next.js with src/; Next.js without
// src/ maps it to the project root.
const aliasBase = existsSync(abs('src')) ? 'src/' : '';
// '@/components/ui' -> 'src/components/ui' (or 'components/ui')
const aliasPath = (alias) => alias?.replace(/^@\//, aliasBase);
// At most 8 downloads at a time, each tried twice: a project with a hundred
// items would otherwise open a hundred connections at once, and some servers
// drop them. A failed download resolves to null and the caller reports it.
const fetched = new Map();
let active = 0;
const waiting = [];
async function download(url) {
  if (active >= 8)
    await new Promise((resolve) => waiting.push(resolve));
  active++;
  try {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await fetch(url, {
          signal: AbortSignal.timeout(20_000),
        });
        if (res.ok) return await res.json();
        if (res.status === 404) return null;
      } catch {
        // retry once
      }
    }
    return null;
  } finally {
    active--;
    waiting.shift()?.();
  }
}

// Importing normalize for tests must not scan the caller's project.
function readProject() {
  const componentsJson = readJson('components.json');
  const pkg = readJson('package.json');
  const sourceFiles = aliasBase
    ? [...walk(abs('src')), ...walk(abs('app'))]
    : ['app', 'components', 'lib', 'hooks', 'blocks'].flatMap((d) =>
        walk(abs(d)),
      );
  const cssFiles = [
    ...new Set([
      ...sourceFiles.filter((f) => f.endsWith('.css')),
      ...(componentsJson?.tailwind?.css
        ? [componentsJson.tailwind.css]
        : []),
    ]),
  ];
  const css = cssFiles.map((f) => readIf(f) ?? '').join('\n');

  // CI and agent files usually sit at the repository root, which may be above
  // the frontend folder (for example web/ next to a .NET server/).
  let repoRoot = root;
  while (!existsSync(path.join(repoRoot, '.git'))) {
    const up = path.dirname(repoRoot);
    if (up === repoRoot) {
      repoRoot = root;
      break;
    }
    repoRoot = up;
  }

  return {
    root,
    repoRoot,
    offline: args.includes('--offline'),
    args: { url: valuesOf('--url')[0] },
    pkg,
    deps: { ...pkg?.dependencies, ...pkg?.devDependencies },
    componentsJson,
    stack: componentsJson ? 'react' : 'other',
    // The project uses VD when it pulls from the registry or carries the
    // theme (projects that copied the tokens by hand).
    usesVd:
      !!componentsJson?.registries?.['@vital-design'] ||
      css.includes('--grayscale-opacity-800'),
    sourceFiles,
    css,
    exists: (p) => existsSync(abs(p)),
    read: (p) => readFileSync(abs(p), 'utf8'),
    readIf,
    aliasPath,
    // Fetches from the official registry, not the project's: a mirror is
    // what registry-url reports.
    fetchItem: (name) => {
      if (!fetched.has(name))
        fetched.set(name, download(OFFICIAL.replace('{name}', name)));
      return fetched.get(name);
    },
  };
}

// ---------- helpers for checks ----------
const lineAt = (text, index) =>
  text.slice(0, index).split('\n').length;
const install = (name) =>
  `npx shadcn@latest add @vital-design/${name}`;
const major = (range) =>
  Number(String(range ?? '').match(/\d+/)?.[0] ?? NaN);
// 'catalog:', 'latest', 'workspace:*' and the like name no version to check.
const otherMajor = (range, want) =>
  !Number.isNaN(major(range)) && major(range) !== want;

// Opening tags of a JSX element, across lines: up to the '>' that is outside
// strings and {expressions}, so '[&>svg]:size-4' or '=>' does not end it.
function* tags(text, name) {
  for (const m of text.matchAll(new RegExp(`<${name}\\b`, 'g'))) {
    let quote = null;
    let depth = 0;
    for (let i = m.index + m[0].length; i < text.length; i++) {
      const c = text[i];
      if (quote) {
        if (c === quote && text[i - 1] !== '\\') quote = null;
      } else if (c === '"' || c === "'" || c === '`') quote = c;
      else if (c === '{') depth++;
      else if (c === '}') depth--;
      else if (c === '>' && depth === 0) {
        yield { 0: text.slice(m.index, i + 1), index: m.index };
        break;
      }
    }
  }
}

// ---------- common: any project on VD ----------
const REQUIRED_TOKENS = [
  '--app-canvas',
  '--border-overlap',
  '--text-caption-2',
];
const FONTS = [
  {
    item: 'font-roboto',
    family: 'Roboto',
    loaded:
      /@fontsource(-variable)?\/roboto\b|family=Roboto\b|\bRoboto\s*\(|@font-face\s*{[^}]*font-family:\s*['"]?Roboto\b/,
  },
  {
    item: 'font-noto-sans-tc',
    family: 'Noto Sans TC',
    loaded:
      /@fontsource(-variable)?\/noto-sans-tc\b|family=Noto\+Sans\+TC\b|\bNoto_Sans_TC\s*\(|@font-face\s*{[^}]*font-family:\s*['"]?Noto Sans TC\b/,
  },
];
const CI_FILES = [
  '.gitlab-ci.yml',
  'azure-pipelines.yml',
  'Jenkinsfile',
  '.github/workflows',
  '.gitlab',
];

const common = {
  name: 'common',
  api: 1,
  applies: (ctx) => ctx.usesVd,
  checks: [
    {
      id: 'registry-url',
      run: (ctx) => {
        // A registry is a URL string or { url, headers }.
        const entry =
          ctx.componentsJson?.registries?.['@vital-design'];
        const url = typeof entry === 'object' ? entry?.url : entry;
        if (!ctx.componentsJson || url === OFFICIAL) return [];
        return [
          {
            severity: 'error',
            file: 'components.json',
            message: url
              ? `@vital-design points to ${url}, not the official registry; components installed from it may be old`
              : 'No @vital-design registry, so shadcn cannot install or upgrade VD components',
            fix: url
              ? `Set it to ${OFFICIAL}, then follow upgrade-vital-design`
              : `Add "registries": { "@vital-design": "${OFFICIAL}" }`,
          },
        ];
      },
    },
    {
      id: 'theme-tokens',
      run: (ctx) => {
        const missing = REQUIRED_TOKENS.filter(
          (t) => !ctx.css.includes(`${t}:`),
        );
        return missing.length
          ? [
              {
                severity: 'error',
                file: ctx.componentsJson?.tailwind?.css,
                message: `The theme is older than the components: ${missing.join(', ')} missing, so the app canvas, borders, or text sizes render wrong`,
                fix: `${install('vital-theme')} (or copy the tokens from https://vittal.design/r/vital-theme.json)`,
              },
            ]
          : [];
      },
    },
    {
      id: 'fonts',
      run: (ctx) => {
        const sources = [
          ctx.readIf('index.html') ?? '',
          ctx.css,
          JSON.stringify(ctx.deps),
          ...ctx.sourceFiles
            .filter((f) => /\.[jt]sx?$/.test(f))
            .map((f) => ctx.read(f)),
        ].join('\n');
        return FONTS.filter((f) => !f.loaded.test(sources)).map(
          (f) => ({
            severity: 'warn',
            message: `${f.family} is not loaded, so text falls back to a system font`,
            fix: install(f.item),
          }),
        );
      },
    },
    {
      id: 'design-lint',
      run: (ctx) => {
        const out = [];
        const oxlintrc = ctx.readIf('.oxlintrc.json');
        if (!oxlintrc || !ctx.exists('vital-design.lint.json'))
          out.push({
            severity: 'warn',
            message:
              'The design lint is not set up, so raw colors and unknown classes go unnoticed',
            fix: `${install('vital-design-lint')}, then extend ./vital-design.lint.json from .oxlintrc.json (https://vittal.design/docs/getting-started/design-lint)`,
          });
        else if (!oxlintrc.includes('vital-design.lint.json'))
          out.push({
            severity: 'warn',
            file: '.oxlintrc.json',
            message:
              '.oxlintrc.json does not extend vital-design.lint.json, so the design rules do not run',
            fix: 'Add "./vital-design.lint.json" to "extends" and "@shadcn/lint" to "jsPlugins"',
          });
        const ci = CI_FILES.flatMap((f) => {
          const p = path.join(ctx.repoRoot, f);
          if (!existsSync(p)) return [];
          return statSync(p).isDirectory()
            ? readdirSync(p).map((n) => path.join(p, n))
            : [p];
        }).filter((p) => statSync(p).isFile());
        if (!ci.length)
          return [
            ...out,
            {
              severity: 'info',
              message:
                'No CI config found; run the lint in CI once there is one',
              fix: 'Run npx oxlint --max-warnings 0 in the pipeline',
            },
          ];
        const lintScript = /oxlint/.test(
          ctx.pkg?.scripts?.lint ?? '',
        );
        const runsLint = ci.some((p) => {
          const t = readFileSync(p, 'utf8');
          return (
            /oxlint/.test(t) ||
            (lintScript &&
              /\b(npm run|pnpm( run)?|yarn) lint\b/.test(t))
          );
        });
        if (!runsLint)
          out.push({
            severity: 'warn',
            file: path.relative(ctx.root, ci[0]),
            message:
              'CI does not run the lint, so design lint errors can be merged',
            fix: 'Run npx oxlint --max-warnings 0 (or the lint script) in the pipeline',
          });
        return out;
      },
    },
    {
      id: 'skills',
      run: (ctx) =>
        [ctx.root, ctx.repoRoot].some((dir) =>
          existsSync(
            path.join(
              dir,
              '.agents/skills/use-vital-design/SKILL.md',
            ),
          ),
        )
          ? []
          : [
              {
                severity: 'info',
                message:
                  'Agents in this project do not have the Vittal Design skills',
                fix: install('vital-design-skills'),
              },
            ],
    },
  ],
};

// ---------- react: projects that install from the registry ----------

// Keep delimiters and operators. Match whole strings before looking for
// comments, so e.g. "A // B" remains text.
const TOKEN =
  /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|`(?:\\[\s\S]|[^`\\])*`|\/\/[^\r\n]*|\/\*[\s\S]*?\*\/|[\w$]+|\+\+|--|=>|\|\||&&|\S/g;

function isClassList(tokens, scope, next) {
  const prev = tokens.at(-1);
  return (
    (prev === '=' && tokens.at(-2) === 'className') ||
    (prev === ':' &&
      tokens.at(-2) === 'className' &&
      [',', '}'].includes(next)) ||
    (prev === '{' &&
      tokens.at(-2) === '=' &&
      tokens.at(-3) === 'className' &&
      next === '}') ||
    (['cn', 'clsx', 'cva'].includes(scope?.callee) &&
      ['(', ','].includes(prev) &&
      [')', ','].includes(next))
  );
}

// Recognize a single JSX element with simple names and no nested tags.
// Skip balanced expression containers, but reject siblings and operators.
function singleElement(parts, start, end) {
  const name = parts[start + 1];
  if (parts[start] !== '<' || !/^[a-zA-Z_$][\w$]*$/.test(name))
    return false;
  let body = false;
  let depth = 0;
  for (let i = start + 2; i < end; i++) {
    const t = parts[i];
    if (t === '{') depth++;
    if (t === '}') {
      if (!depth) return false;
      depth--;
      continue;
    }
    if (depth) continue;
    if (t === '<')
      return (
        body &&
        i + 4 === end &&
        parts[i + 1] === '/' &&
        parts[i + 2] === name &&
        parts[i + 3] === '>'
      );
    if (t === '>') {
      if (body) return false;
      if (parts[i - 1] === '/') return i + 1 === end;
      body = true;
    } else if (!body && !/^(?:[\w$]+|[-=/]|['"].*)$/.test(t))
      return false;
  }
  return false;
}

// Prettier wraps long return values and conditional branches. Only
// unwrap a complete expression, never the arguments of a call.
function optionalParens(scope, first, parts, end) {
  const { open } = scope;
  const after = parts[end + 1];
  const before = scope.callee;
  if (scope.comma) return false;
  const fallback = before === '?' && parts[open - 2] === '?';
  if (
    after === '}' &&
    (fallback || before === '&&') &&
    singleElement(parts, open + 1, end)
  )
    return true;
  if (
    [';', 'const', 'return', undefined].includes(after) &&
    before === '=' &&
    parts[open - 3] === 'const' &&
    singleElement(parts, open + 1, end)
  )
    return true;
  if (
    [';', 'return', undefined].includes(after) &&
    before === ':' &&
    open + 2 === end &&
    /^[a-zA-Z_$][\w$]*$/.test(first)
  )
    return true;
  return (
    (before === 'return' &&
      [undefined, ';', '}', 'return'].includes(after)) ||
    (before === '?' && after === ':') ||
    (before === ':' && ['}', ',', ')'].includes(after)) ||
    (before === '=>' &&
      first !== '{' &&
      [undefined, ';', ',', ')', '}', 'export'].includes(after))
  );
}

export function normalize(source, imports = new Map()) {
  const parts = (source.match(TOKEN) ?? []).filter(
    (t) => !t.startsWith('//') && !t.startsWith('/*'),
  );
  const tokens = [];
  const scopes = [];
  for (const [i, token] of parts.entries()) {
    const prev = tokens.at(-1);
    const next = parts[i + 1];
    if (token === ';') continue;
    // Optional trailing commas (including type parameters), not array holes.
    if (
      token === ',' &&
      [')', ']', '}', '>'].includes(next) &&
      ![',', '['].includes(prev)
    )
      continue;
    // TypeScript permits a leading | on multiline union types.
    if (token === '|' && ['=', ':', ',', '<', '('].includes(prev))
      continue;

    if (token === ',' && scopes.length) scopes.at(-1).comma = true;
    if (['(', '[', '{'].includes(token)) {
      scopes.push({
        start: tokens.length,
        open: i,
        callee: token === '(' ? prev : null,
      });
    } else if ([')', ']', '}'].includes(token)) {
      const scope = scopes.pop();
      if (
        token === ')' &&
        scope &&
        (optionalParens(scope, tokens[scope.start + 1], parts, i) ||
          // Prettier's arrowParens: 'avoid' omits (x) in x => ...
          (next === '=>' &&
            tokens.length === scope.start + 2 &&
            /^[\w$]+$/.test(prev)))
      ) {
        tokens.splice(scope.start, 1);
        continue;
      }
    } else if (/^['"`]/.test(token)) {
      if (token.startsWith('`') && token.includes('${')) {
        // Only reformat expressions, never reorder the surrounding text.
        tokens.push(
          token.replace(
            /\$\{([^{}]*)\}/g,
            (_, expr) => '${' + normalize(expr) + '}',
          ),
        );
        continue;
      }
      let value = token.slice(1, -1).replace(/\\(['"])/g, '$1');
      if (prev === 'from' || prev === 'import') {
        value = imports.get(value) ?? value;
      } else if (isClassList(tokens, scopes.at(-1), next)) {
        value = value.trim().split(/\s+/).sort().join(' ');
      }
      tokens.push(JSON.stringify(value));
      continue;
    }
    tokens.push(token);
  }
  return tokens.join(' ');
}

// Where shadcn writes a registry file, for the item types doctor compares.
function installedPath(file, aliases) {
  // shadcn drops a target's src/ when the project has no src/ folder.
  if (file.target)
    return file.target
      .replace(/^~\//, '')
      .replace(/^src\//, aliasBase);
  const base = path.basename(file.path);
  if (file.type === 'registry:ui')
    return `${aliasPath(aliases.ui)}/${base}`;
  if (file.type === 'registry:hook')
    return `${aliasPath(aliases.hooks)}/${base}`;
  if (file.type === 'registry:lib')
    return `${aliasPath(aliases.lib)}/${base}`;
  return null;
}

// Icons renamed on 2026-11-16 to match the design's icon list.
const RENAMED_ICONS = {
  CalendarIcon: 'CalendarDaysIcon',
  CaretLeftIcon: 'CaretLeftSolidIcon',
  CaretRightIcon: 'CaretRightSolidIcon',
  ChevronDoubleLeftIcon: 'AnglesLeftIcon',
  ChevronDoubleRightIcon: 'AnglesRightIcon',
  ChevronDownIcon: 'AngleDownIcon',
  ChevronDownSolidIcon: 'AngleDownSolidIcon',
  ChevronLeftIcon: 'AngleLeftIcon',
  ChevronRightIcon: 'AngleRightIcon',
  ChevronUpIcon: 'AngleUpIcon',
  ChevronUpSolidIcon: 'AngleUpSolidIcon',
  CloseIcon: 'XmarkIcon',
  DisabledIcon: 'BanIcon',
  SearchIcon: 'MagnifyingGlassIcon',
};

// Read literal module paths without treating imports in comments or strings
// as code. Computed paths and files outside sourceFiles need manual review.
function* modulePaths(source) {
  const tokens =
    source.match(
      /\/\/[^\r\n]*|\/\*[\s\S]*?\*\/|(['"`])(?:\\[\s\S]|(?!\1)[^\\])*\1|[\w$]+|\S/g,
    ) ?? [];
  const code = tokens.filter(
    (t) => !t.startsWith('//') && !t.startsWith('/*'),
  );
  for (const [i, token] of code.entries()) {
    if (!/^['"`]/.test(token) || token.includes('${')) continue;
    const prev = code[i - 1];
    if (
      prev === 'from' ||
      prev === 'import' ||
      (prev === '(' &&
        ['import', 'require'].includes(code[i - 2]) &&
        [')', ','].includes(code[i + 1]))
    ) {
      yield token.slice(1, -1);
    }
  }
}

function iconReferences(ctx, dir) {
  const counts = new Map();
  for (const file of ctx.sourceFiles) {
    if (!/\.[cm]?[jt]sx?$/.test(file)) continue;
    for (const specifier of modulePaths(ctx.read(file))) {
      const target = specifier.startsWith('.')
        ? path.posix.join(path.posix.dirname(file), specifier)
        : aliasPath(specifier);
      if (path.posix.dirname(target) !== dir) continue;
      const name = path.posix
        .basename(target)
        .replace(/\.[cm]?[jt]sx?$/, '');
      counts.set(name, (counts.get(name) ?? 0) + 1);
    }
  }
  return counts;
}

// AngleDownSolidIcon -> icon-angle-down-solid
const iconItem = (name) =>
  `icon-${name
    .replace(/Icon$/, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase()}`;

// Workarounds the old vittal-design-rules starter taught. Current VD does
// these itself, so the workaround duplicates or overrides the default.
const LEGACY = [
  {
    tag: 'DialogHeader',
    test: (t) => /(^|[\s"'`])bg-none\b/.test(t),
    message: 'DialogHeader overrides the background with bg-none',
    fix: 'Remove it: the dialog header is plain white now (reinstall @vital-design/dialog if it is not)',
  },
  {
    block: /<DialogHeader\b[\s\S]*?<\/DialogHeader>/g,
    test: (t) => /<DialogClose\b/.test(t),
    message: 'DialogHeader has its own close button',
    fix: 'Remove it: DialogPopup draws ✕ itself (showCloseButton={false} to draw your own)',
  },
  {
    line: /\bfallback=\{\s*avatarText\(/,
    message: 'Avatar fallback built with avatarText()',
    fix: 'Pass name instead; Avatar takes the initial itself',
  },
  {
    tag: 'Avatar',
    test: (t) =>
      /(^|[\s"'`])w-5(?=[\s"'`])/.test(t) &&
      /\btext-\[10px\]/.test(t),
    message: 'Avatar sized with w-5 text-[10px]',
    fix: 'Use size="2xs"',
  },
  {
    tag: 'TooltipContent',
    test: (t) => /\bcollisionPadding=\{\s*16\s*\}/.test(t),
    message:
      'Tooltip passes collisionPadding={16}, which is the default',
    fix: 'Remove collisionPadding',
  },
  {
    tag: 'FieldLabel',
    test: (t) => /(^|[\s"'`:])(min-)?w-\[100px\]/.test(t),
    message:
      'FieldLabel sets a 100px width, which horizontal Field already does',
    fix: 'Remove the width (reinstall @vital-design/field if labels do not line up)',
  },
  {
    line: /toast-viewport[^\s"'`]*\]:z-|<(ToastViewport|ToastProvider|Toaster)\b[^>]*className=[^>]*(^|[\s"'`])z-/,
    message: 'Toast layer overridden with z-index',
    fix: 'Remove it: Toast is already above sheets and dialogs (reinstall @vital-design/toast if it is not)',
  },
  {
    css: true,
    block:
      /\[data-slot=['"]?toast-viewport['"]?\][^{]*\{[^}]*\bz-index\s*:[^}]*\}/g,
    test: () => true,
    message: 'Toast layer overridden with z-index in CSS',
    fix: 'Remove the rule: Toast is already above sheets and dialogs (reinstall @vital-design/toast if it is not)',
  },
  {
    line: /^\s*import\b[^'"]*['"][^'"]*\/cloud\.jpe?g['"]/,
    message: 'Sidebar cloud image imported from cloud.jpg',
    fix: "Use import { cloudImage } from '@/lib/cloud-image', then delete cloud.jpg. The sidebar-cloud blocks install lib/cloud-image.ts; if the app's sidebar is its own, take only that file from https://vittal.design/r/sidebar-cloud-01.json",
  },
  {
    tag: 'DropdownMenuItem',
    test: (t) =>
      /className=[\s\S]*['"`\s]text-destructive(?![-\w])/.test(t),
    message: 'DropdownMenuItem colored red with className',
    fix: 'Use variant="destructive"',
  },
];

const react = {
  name: 'react',
  api: 1,
  applies: (ctx) => ctx.stack === 'react' && ctx.usesVd,
  checks: [
    {
      id: 'dependencies',
      run: (ctx) => {
        const d = ctx.deps;
        const out = [];
        const add = (severity, message, fix) =>
          out.push({ severity, file: 'package.json', message, fix });
        if (d.react && major(d.react) < 19)
          add(
            'error',
            `react ${d.react}: VD components need React 19 (ref as a prop)`,
            'Upgrade react and react-dom to 19',
          );
        if (
          d['react-day-picker'] &&
          otherMajor(d['react-day-picker'], 10)
        )
          add(
            'warn',
            `react-day-picker ${d['react-day-picker']}: VD Calendar is written for v10`,
            'npm install react-day-picker@^10',
          );
        if (
          d['@tanstack/react-table'] &&
          otherMajor(d['@tanstack/react-table'], 8)
        )
          add(
            'warn',
            `@tanstack/react-table ${d['@tanstack/react-table']}: VD Data Table is written for v8`,
            'npm install @tanstack/react-table@^8',
          );
        if (d['@fed/vital-design'])
          add(
            'warn',
            '@fed/vital-design is the legacy package (styled-components); new code should not use it',
            'Move screens over in steps with the migrate-to-vital-design skill',
          );
        for (const lib of [
          'styled-components',
          '@emotion/styled',
          '@emotion/react',
        ])
          if (d[lib])
            add(
              'warn',
              `${lib}: VD styles with Tailwind and theme tokens, not CSS-in-JS`,
              'Write new styles with Tailwind utilities and tokens',
            );
        for (const lib of [
          'antd',
          '@mui/material',
          'react-bootstrap',
          'bootstrap',
        ])
          if (d[lib])
            add(
              'warn',
              `${lib} is another UI library; screens mixing it with VD look inconsistent`,
              'Use the VD component instead; migrate-to-vital-design covers moving off it',
            );
        return out;
      },
    },
    {
      id: 'cn-text-sizes',
      run: (ctx) => {
        const file = `${aliasPath(ctx.componentsJson.aliases?.utils ?? '@/lib/utils')}.ts`;
        const text = ctx.readIf(file);
        if (
          !text ||
          (/'font-size'/.test(text) && /caption-2/.test(text))
        )
          return [];
        return [
          {
            severity: 'warn',
            file,
            message:
              'cn() does not know the text-h1 … text-caption-2 sizes, so it drops them when a text color follows',
            fix: `${install('utils')}. It overwrites the file: copy any createCn settings of your own back in`,
          },
        ];
      },
    },
    {
      id: 'renamed-icons',
      run: (ctx) => {
        const dir = `${aliasPath(ctx.componentsJson.aliases?.components ?? '@/components')}/icons`;
        if (!ctx.exists(dir)) return [];
        const names = readdirSync(abs(dir))
          .map((f) => f.replace(/\.tsx$/, ''))
          .filter((name) => RENAMED_ICONS[name]);
        if (!names.length) return [];
        const references = iconReferences(ctx, dir);
        return names.map((name) => {
          const uses = references.get(name);
          return {
            severity: 'warn',
            file: `${dir}/${name}.tsx`,
            message: `${name} was renamed to ${RENAMED_ICONS[name]}${uses ? ` (imported ${uses} time${uses > 1 ? 's' : ''})` : ' (no direct imports found in scanned files)'}`,
            fix: uses
              ? `${install(iconItem(RENAMED_ICONS[name]))}, update the imports, then delete ${name}.tsx`
              : `Check for references manually before deleting ${name}.tsx`,
          };
        });
      },
    },
    {
      id: 'template-button',
      run: (ctx) => {
        const dir = aliasPath(
          ctx.componentsJson.aliases?.ui ?? '@/components/ui',
        );
        if (!ctx.exists(dir)) return [];
        if (!readdirSync(abs(dir)).includes('button.tsx')) return [];
        const vd = /data-slot="button"/.test(
          ctx.read(`${dir}/button.tsx`),
        );
        return [
          {
            severity: 'warn',
            file: `${dir}/button.tsx`,
            message: vd
              ? "VD's Button is saved as button.tsx; imports of @/components/ui/Button fail on case-sensitive systems (Linux CI)"
              : "shadcn's template button.tsx sits next to VD's Button.tsx; on macOS and Windows they are the same file",
            fix: vd
              ? 'Rename it to Button.tsx in two steps (button.tsx -> button.tmp.tsx -> Button.tsx)'
              : `Delete it, then ${install('button')}`,
          },
        ];
      },
    },
    {
      id: 'legacy-workarounds',
      run: (ctx) => {
        const vdDirs = [
          aliasPath(
            ctx.componentsJson.aliases?.ui ?? '@/components/ui',
          ),
          `${aliasPath(ctx.componentsJson.aliases?.components ?? '@/components')}/icons`,
          aliasPath('@/blocks'),
        ];
        const out = [];
        for (const file of ctx.sourceFiles) {
          const css = file.endsWith('.css');
          if (!css && !/\.[jt]sx$/.test(file)) continue;
          if (vdDirs.some((d) => file.startsWith(`${d}/`))) continue;
          const text = ctx.read(file);
          for (const rule of LEGACY) {
            if (Boolean(rule.css) !== css) continue;
            const hits = rule.line
              ? [...text.split('\n').entries()]
                  .filter(([, l]) => rule.line.test(l))
                  .map(([i]) => i + 1)
              : [
                  ...(rule.block
                    ? text.matchAll(rule.block)
                    : tags(text, rule.tag)),
                ]
                  .filter((m) => rule.test(m[0]))
                  .map((m) => lineAt(text, m.index));
            for (const line of hits)
              out.push({
                severity: 'warn',
                file,
                line,
                message: rule.message,
                fix: rule.fix,
              });
          }
        }
        return out;
      },
    },
    {
      id: 'vd-files-drift',
      run: async (ctx) => {
        if (ctx.offline) return [];
        const index = await ctx.fetchItem('registry');
        if (!index)
          return [
            {
              severity: 'warn',
              message:
                'Could not reach the registry; skipped comparing installed files',
            },
          ];
        const aliases = ctx.componentsJson.aliases;
        // Rewrite only registry module specifiers with a known install
        // destination. An unrelated import can have the same basename.
        const imports = new Map();
        const known = new Set();
        for (const item of index.items) {
          for (const file of item.files ?? []) {
            const dest = installedPath(file, aliases);
            if (!dest) continue;
            known.add(dest);
            if (!file.path.startsWith('src-v2/')) continue;
            imports.set(
              file.path
                .replace(/^src-v2\//, '@/')
                .replace(/\.tsx?$/, ''),
              '@/' +
                dest.slice(aliasBase.length).replace(/\.tsx?$/, ''),
            );
          }
        }
        // Only items with at least one file in the project.
        const installed = index.items.filter((item) =>
          (item.files ?? []).some((f) => {
            const p = installedPath(f, aliases);
            return p && ctx.exists(p);
          }),
        );
        const findings = [];
        const failed = [];
        await Promise.all(
          installed.map(async ({ name }) => {
            const item = await ctx.fetchItem(name);
            if (!item) failed.push(name);
            for (const f of item?.files ?? []) {
              const p = installedPath(f, aliases);
              if (!p || !ctx.exists(p) || f.type === 'registry:file')
                continue;
              if (
                normalize(ctx.read(p)) ===
                normalize(f.content, imports)
              )
                continue;
              findings.push({
                severity: 'warn',
                file: p,
                item: name,
                size: item.files.length,
                message: `Differs from @vital-design/${name} in the registry: older version, or edited in the project`,
                fix: `See what changed: ${install(name)} --diff. Then follow upgrade-vital-design`,
              });
            }
          }),
        );
        // Several items can share a file (vital-icons and icon-*): name the
        // smallest one, so reinstalling it does not pull in the others.
        const seen = new Set();
        const ui = aliasPath(aliases?.ui ?? '@/components/ui');
        // Files in VD's folders that no registry item ships: removed or
        // renamed items (renamed icons have their own check), or the app's own.
        const unknown = [
          ui,
          `${aliasPath(aliases?.components ?? '@/components')}/icons`,
        ]
          .filter((dir) => ctx.exists(dir))
          .flatMap((dir) =>
            readdirSync(abs(dir))
              .filter((f) => /\.tsx?$/.test(f))
              .map((f) => `${dir}/${f}`),
          )
          .filter(
            (p) =>
              !known.has(p) &&
              !RENAMED_ICONS[path.basename(p).replace(/\.tsx$/, '')],
          )
          .sort((a, b) => a.localeCompare(b))
          .map((p) => ({
            severity: 'info',
            file: p,
            message:
              "No registry item ships this file: removed or renamed in VD, or the app's own file",
            fix: 'Check the changelog (https://vittal.design/docs/changelog.md); keep it if the app wrote it',
          }));
        return [
          ...(failed.length
            ? [
                {
                  severity: 'warn',
                  message: `Could not download ${failed.length} registry item(s), so their files were not compared: ${failed.sort((a, b) => a.localeCompare(b)).join(', ')}`,
                  fix: 'Run vd-doctor again',
                },
              ]
            : []),
          ...findings
            .sort((a, b) => a.size - b.size)
            .filter((f) => !seen.has(f.file) && seen.add(f.file))
            .map((f) => {
              delete f.size;
              return f;
            })
            .sort((a, b) => a.file.localeCompare(b.file)),
          ...unknown,
        ];
      },
    },
  ],
};

// ---------- run ----------
if (
  process.argv[1] &&
  existsSync(process.argv[1]) &&
  pathToFileURL(realpathSync(process.argv[1])).href ===
    import.meta.url
)
  void main();

async function main() {
  const ctx = readProject();
  const results = [];
  const [nodeMajor, nodeMinor] = process.versions.node
    .split('.')
    .map(Number);
  const supportedNode =
    !process.versions.node.includes('-') &&
    ((nodeMajor === 20 && nodeMinor >= 19) ||
      (nodeMajor === 22 && nodeMinor >= 12) ||
      nodeMajor >= 23);
  if (!supportedNode) {
    const range = '^20.19.0 || >=22.12.0';
    // Only enforce a known requirement of a direct dependency. Catalogs,
    // aliases and mixed ranges may resolve to an older toolchain.
    const requiresRange = (name, majors) => {
      const spec = ctx.deps[name];
      if (!spec) return false;
      const engine = readJson(`node_modules/${name}/package.json`)
        ?.engines?.node;
      if (engine) return engine === range;
      const match = /^[~^]?(\d+)(?:\.(?:\d+|x)){0,2}$/.exec(spec);
      return !!match && majors.includes(Number(match[1]));
    };
    const required =
      requiresRange('vite', [7, 8]) ||
      requiresRange('@vitejs/plugin-react', [5, 6]);
    results.push({
      id: 'common/node-version',
      severity: required ? 'error' : 'warn',
      message: `Node ${process.versions.node} is outside the ${required ? 'Vite toolchain' : 'Vite preset'} range (${range})`,
      fix: required
        ? `Upgrade Node to ${range}`
        : 'Check the Node requirements of your project and CLI before using the Vite preset',
    });
  }

  // Check packs from outside VD (for example the design rules' own pack) use
  // the same shape as the built-in ones.
  const external = await Promise.all(
    valuesOf('--pack').map(
      async (p) =>
        (await import(pathToFileURL(path.resolve(root, p)).href))
          .default,
    ),
  );
  if (!ctx.usesVd)
    results.push({
      id: 'common/uses-vd',
      severity: 'info',
      message:
        'This project does not use Vittal Design yet, so the VD-specific checks were skipped',
      fix: 'Start with the migrate-to-vital-design skill',
    });
  for (const pack of [common, react, ...external]) {
    if (pack.api !== 1 || !pack.applies(ctx)) continue;
    for (const check of pack.checks) {
      for (const f of await check.run(ctx))
        results.push({ id: `${pack.name}/${check.id}`, ...f });
    }
  }

  if (args.includes('--json')) {
    console.log(JSON.stringify(results, null, 2));
  } else {
    const mark = { error: '✗', warn: '!', info: '·' };
    // A project behind the registry differs in dozens of files, which would
    // bury everything else: without --verbose, print them as one line and
    // leave out the app's own files in VD's folders (only upgrades need them).
    const verbose = args.includes('--verbose');
    const drift = results.filter(
      (r) => r.id === 'react/vd-files-drift' && r.item,
    );
    const shown = verbose
      ? results
      : [
          ...results.filter(
            (r) =>
              r.id !== 'react/vd-files-drift' ||
              !r.file ||
              (drift.length === 1 && r.item),
          ),
          ...(drift.length > 1
            ? [
                {
                  id: 'react/vd-files-drift',
                  severity: 'warn',
                  message: `${drift.length} installed VD files differ from the registry: older versions, or edited in the project`,
                  fix: 'List them: node scripts/vd-doctor.mjs --verbose. Then follow upgrade-vital-design',
                },
              ]
            : []),
        ];
    for (const r of shown) {
      if (r.via === 'coverage') continue;
      const where = r.file
        ? `${r.file}${r.line ? `:${r.line}` : ''}`
        : '';
      const via = r.via ? ` [${r.via}]` : '';
      console.log(
        `${mark[r.severity]} ${r.id}${via}  ${where}\n  ${r.message}\n  → ${r.fix ?? ''}\n`,
      );
    }
    const coverage = results.filter((r) => r.via === 'coverage');
    if (coverage.length)
      console.log(
        coverage.map((r) => `· ${r.message}`).join('\n') + '\n',
      );
    const count = (s) => shown.filter((r) => r.severity === s).length;
    console.log(
      shown.some((r) => r.severity !== 'info')
        ? `${count('error')} error(s), ${count('warn')} warning(s)`
        : '✓ No problems found',
    );
  }
  process.exitCode = results.some((r) => r.severity === 'error')
    ? 1
    : 0;
}
