#!/usr/bin/env tsx

/**
 * Installs every registry item into one new project outside the repo, the way
 * a consumer would (`shadcn add`, npm's latest versions), then type-checks and
 * builds it. Catches new releases of packages the registry does not pin.
 *
 * All items share one project, so a package one item forgot to list can be
 * supplied by another; registry:validate checks the lists per item.
 *
 * Reads public/r, so run `pnpm run registry:smoke`, which builds it first.
 */
import { execFile } from 'child_process';
import * as fs from 'fs';
import { createServer } from 'http';
import type { AddressInfo } from 'net';
import * as os from 'os';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { promisify } from 'util';
import { registry } from '../registry/index';

const ROOT_DIR = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
);
const { devDependencies } = JSON.parse(
  fs.readFileSync(path.join(ROOT_DIR, 'package.json'), 'utf-8'),
) as { devDependencies: Record<string, string> };

// The project's own toolchain, on the ranges this repo develops on, so a
// failure points at a registry dependency.
const pick = (names: string[]) =>
  Object.fromEntries(
    names.map((name) => [name, devDependencies[name]]),
  );

const server = createServer((req, res) => {
  const file = path.join(
    ROOT_DIR,
    'public/r',
    // init adds a query string to the preset URL.
    path.basename(new URL(req.url ?? '', 'http://x').pathname),
  );
  if (!fs.existsSync(file)) {
    res.writeHead(404).end();
    return;
  }
  res.setHeader('Content-Type', 'application/json');
  // The preset names the production registry; point it at this server.
  res.end(
    fs
      .readFileSync(file, 'utf-8')
      .replace(/https:\/\/vittal\.design\/r\//g, `${origin}/`),
  );
});
await new Promise<void>((resolve) => {
  server.listen(0, '127.0.0.1', resolve);
});
const { port } = server.address() as AddressInfo;
const origin = `http://127.0.0.1:${port}`;

const dir = fs.mkdtempSync(
  path.join(os.tmpdir(), 'vital-registry-smoke-'),
);
const presetDir = fs.mkdtempSync(
  path.join(os.tmpdir(), 'vital-preset-smoke-'),
);

const files: Record<string, unknown> = {
  'package.json': {
    name: 'registry-smoke',
    private: true,
    type: 'module',
    dependencies: pick(['react', 'react-dom']),
    devDependencies: pick([
      '@tailwindcss/vite',
      '@types/react',
      '@types/react-dom',
      'tailwindcss',
      'typescript',
      'vite',
    ]),
  },
  'tsconfig.json': {
    compilerOptions: {
      target: 'ES2022',
      lib: ['ES2022', 'DOM', 'DOM.Iterable'],
      module: 'ESNext',
      moduleResolution: 'bundler',
      jsx: 'react-jsx',
      strict: true,
      noEmit: true,
      skipLibCheck: true,
      types: ['vite/client'],
      paths: { '@/*': ['./src/*'] },
    },
    include: ['src'],
  },
  'components.json': {
    $schema: 'https://ui.shadcn.com/schema.json',
    style: 'new-york',
    rsc: false,
    tsx: true,
    tailwind: {
      config: '',
      css: 'src/index.css',
      baseColor: 'neutral',
      cssVariables: true,
    },
    aliases: {
      components: '@/components',
      utils: '@/lib/utils',
      ui: '@/components/ui',
      lib: '@/lib',
      hooks: '@/hooks',
    },
    registries: {
      '@vital-design': `${origin}/{name}.json`,
    },
  },
  'vite.config.ts': `import tailwindcss from '@tailwindcss/vite';
export default {
  plugins: [tailwindcss()],
  resolve: { alias: { '@': new URL('./src', import.meta.url).pathname } },
};
`,
  'index.html':
    '<script type="module" src="/src/main.tsx"></script>\n',
  'src/index.css': '@import "tailwindcss";\n',
  // Bundle every installed file, so a missing package or export fails.
  'src/main.tsx': `import './index.css';
console.log(import.meta.glob(['./**/*.{ts,tsx}', '!./main.tsx'], { eager: true }));
`,
};
fs.mkdirSync(path.join(dir, 'src'));
for (const [name, content] of Object.entries(files)) {
  fs.writeFileSync(
    path.join(dir, name),
    typeof content === 'string' ? content : JSON.stringify(content),
  );
}

// pnpm passes its settings down as npm_* variables; the project uses npm.
// An empty user config and the public registry, so the projects install
// the way a consumer's would: no internal registry, @fed scope, or token
// from the runner's ~/.npmrc.
const npmrc = path.join(presetDir, '.npmrc-empty');
fs.writeFileSync(npmrc, '');
const env = {
  ...Object.fromEntries(
    Object.entries(process.env).filter(
      ([key]) => !key.toLowerCase().startsWith('npm_'),
    ),
  ),
  npm_config_userconfig: npmrc,
  npm_config_registry: 'https://registry.npmjs.org/',
};

async function run(
  label: string,
  command: string,
  args: string[],
  cwd = dir,
): Promise<boolean> {
  try {
    await promisify(execFile)(command, args, {
      cwd,
      env: { ...env, CI: '1' },
      maxBuffer: 64 * 1024 * 1024,
    });
    console.log(`  ✓ ${label}`);
    return true;
  } catch (e) {
    const { stdout, stderr, message } = e as Error & {
      stdout?: string;
      stderr?: string;
    };
    console.error(`  ✗ ${label}`);
    console.error(
      [stdout, stderr].filter(Boolean).join('\n') || message,
    );
    return false;
  }
}

// The preset installs vd-doctor; a new project must pass it with nothing to
// fix. Its installed files are compared with this build of the registry, so
// a change to how shadcn rewrites files shows up here as drift.
type Finding = { id: string; severity: string; file?: string };
async function doctor(cwd: string): Promise<boolean> {
  let stdout: string;
  try {
    ({ stdout } = await promisify(execFile)(
      'node',
      ['scripts/vd-doctor.mjs', '--json'],
      {
        cwd,
        env: { ...env, VD_DOCTOR_REGISTRY: `${origin}/{name}.json` },
      },
    ));
  } catch (e) {
    stdout = (e as { stdout?: string }).stdout ?? '';
  }
  let problems: Finding[];
  try {
    problems = (JSON.parse(stdout) as Finding[]).filter(
      (r) => r.severity !== 'info',
    );
  } catch {
    console.error('  ✗ preset project vd-doctor');
    console.error(stdout);
    return false;
  }
  if (problems.length) {
    console.error('  ✗ preset project vd-doctor');
    for (const p of problems)
      console.error(`    ${p.severity} ${p.id} ${p.file ?? ''}`);
    return false;
  }
  console.log('  ✓ preset project vd-doctor');
  return true;
}

// registry:base items are for `shadcn init`, not `shadcn add`.
const names = registry.items
  .filter((item) => item.type !== 'registry:base')
  .map((item) => `@vital-design/${item.name}`);
const bin = (name: string) =>
  path.join(dir, 'node_modules/.bin', name);

console.log(`Installing ${names.length} registry items in ${dir}`);

let passed = false;
try {
  const installed =
    (await run('npm install', 'npm', [
      'install',
      '--no-audit',
      '--no-fund',
    ])) &&
    (await run(
      'shadcn add',
      path.join(ROOT_DIR, 'node_modules/.bin/shadcn'),
      ['add', ...names, '--yes', '--overwrite'],
    ));
  if (installed) {
    const { dependencies } = JSON.parse(
      fs.readFileSync(path.join(dir, 'package.json'), 'utf-8'),
    ) as { dependencies: Record<string, string> };
    console.log(
      Object.entries(dependencies)
        .map(([name, range]) => `    ${name} ${range}`)
        .join('\n'),
    );
    // Run both: tsc finds changed types, the build finds missing exports.
    const types = await run('tsc', bin('tsc'), ['--noEmit']);
    const build = await run('vite build', bin('vite'), [
      'build',
      '--logLevel',
      'error',
    ]);
    passed = types && build;
  }
  // A new project the way Getting Started tells consumers to start: the
  // Vite template and the vital-design-app preset (base plus starter-react),
  // with shadcn@latest as the docs say rather than this repo's pinned one.
  const app = path.join(presetDir, 'app');
  const created = await run(
    'shadcn@latest init -p vital-design-app',
    'npx',
    [
      '--yes',
      'shadcn@latest',
      'init',
      '--template',
      'vite',
      '--name',
      'app',
      '--preset',
      `${origin}/vital-design-app.json`,
      '--yes',
    ],
    presetDir,
  );
  let standalone = false;
  if (created) {
    // The template always adds its own button.tsx, which collides with
    // VD's Button.tsx. On a case-insensitive file system (macOS, Windows)
    // both names are one file, named button.tsx with VD's content: rename
    // it in two steps instead of deleting it. Same as the docs.
    const ui = path.join(app, 'src/components/ui');
    if (fs.readdirSync(ui).includes('Button.tsx')) {
      fs.rmSync(path.join(ui, 'button.tsx'), { force: true });
    } else {
      fs.renameSync(
        path.join(ui, 'button.tsx'),
        path.join(ui, 'button.tmp.tsx'),
      );
      fs.renameSync(
        path.join(ui, 'button.tmp.tsx'),
        path.join(ui, 'Button.tsx'),
      );
    }
    // The new project must not need anything outside public npm.
    const pkg = JSON.parse(
      fs.readFileSync(path.join(app, 'package.json'), 'utf-8'),
    ) as Record<string, Record<string, string> | undefined>;
    const local = Object.entries({
      ...pkg.dependencies,
      ...pkg.devDependencies,
    }).filter(
      ([name, range]) =>
        name.startsWith('@fed/') ||
        /^(file|link|workspace|portal):/.test(range),
    );
    standalone = local.length === 0;
    console.log(
      standalone
        ? '  ✓ preset project uses public npm packages only'
        : `  ✗ preset project depends on ${local.map(([n, r]) => `${n}@${r}`).join(', ')}`,
    );
  }
  passed =
    standalone &&
    (await run(
      'preset project build',
      'npm',
      ['run', 'build'],
      app,
    )) &&
    // The preset's .oxlintrc.json and lint policy load, and the new
    // project passes them.
    (await run(
      'preset project oxlint',
      'npx',
      ['oxlint', '--max-warnings', '0'],
      app,
    )) &&
    (await doctor(app)) &&
    passed;
} finally {
  server.close();
  fs.rmSync(dir, { recursive: true, force: true });
  fs.rmSync(presetDir, { recursive: true, force: true });
}

console.log(
  passed ? 'Registry smoke PASSED.' : 'Registry smoke FAILED.',
);
process.exit(passed ? 0 : 1);
