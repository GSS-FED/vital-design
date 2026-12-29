import { execFileSync, spawnSync } from 'child_process';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { afterAll, describe, expect, it } from 'vitest';

// Runs registry/vd-doctor.mjs on small broken projects. The registry smoke
// only checks that a new project has no findings, which an empty check list
// would also pass; these cases make each check prove it still fires.
const doctor = path.resolve(
  __dirname,
  '../../registry/vd-doctor.mjs',
);
const dirs: string[] = [];

type Finding = {
  id: string;
  message: string;
  file?: string;
  fix?: string;
  severity: string;
};

function run(files: Record<string, string>): Finding[] {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vd-doctor-'));
  dirs.push(dir);
  for (const [file, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, file)), {
      recursive: true,
    });
    fs.writeFileSync(path.join(dir, file), text);
  }
  let out: string;
  try {
    out = execFileSync('node', [doctor, '--offline', '--json'], {
      cwd: dir,
      encoding: 'utf8',
    });
  } catch (error) {
    // Exit 1 means it found an error; the JSON is still on stdout.
    out = (error as { stdout: string }).stdout;
  }
  return JSON.parse(out) as Finding[];
}

const componentsJson = (registry: unknown) =>
  JSON.stringify({
    style: 'base-nova',
    tailwind: { css: 'src/index.css' },
    aliases: {
      components: '@/components',
      ui: '@/components/ui',
      utils: '@/lib/utils',
      lib: '@/lib',
      hooks: '@/hooks',
    },
    registries: { '@vital-design': registry },
  });
const oldCn = `import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
export const cn = (...inputs) => twMerge(clsx(inputs));
`;

afterAll(() => {
  for (const dir of dirs)
    fs.rmSync(dir, { recursive: true, force: true });
});

describe('vd-doctor', () => {
  function checkNode(
    version: string,
    deps: Record<string, string>,
    engine?: string,
  ) {
    const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'vd-doctor-'));
    dirs.push(cwd);
    fs.writeFileSync(
      path.join(cwd, 'package.json'),
      JSON.stringify({ devDependencies: deps }),
    );
    if (engine) {
      fs.mkdirSync(path.join(cwd, 'node_modules/vite'), {
        recursive: true,
      });
      fs.writeFileSync(
        path.join(cwd, 'node_modules/vite/package.json'),
        JSON.stringify({ engines: { node: engine } }),
      );
    }
    const result = spawnSync(
      process.execPath,
      [
        '-e',
        `Object.defineProperty(process.versions, 'node', { value: '${version}' });
       import(require('node:url').pathToFileURL(process.argv[1]).href);`,
        doctor,
        '--offline',
        '--json',
      ],
      { cwd, encoding: 'utf8' },
    );
    const findings = JSON.parse(result.stdout) as Finding[];
    return {
      status: result.status,
      issue: findings.find((f) => f.id === 'common/node-version'),
    };
  }

  it.each([
    ['18.16.0', 1],
    ['20.18.1', 1],
    ['20.19.0', 0],
    ['21.7.3', 1],
    ['22.11.0', 1],
    ['22.12.0-rc.1', 1],
    ['22.12.0', 0],
    ['23.0.0', 0],
  ] as const)(
    'checks Node %s for the Vite preset',
    (version, status) => {
      const result = checkNode(version, { vite: '^8.4.3' });
      expect(result.status).toBe(status);
      const { issue } = result;
      if (status === 0) expect(issue).toBeUndefined();
      else {
        expect(issue?.severity).toBe('error');
        expect(issue?.message).toContain(version);
        expect(issue?.fix).toContain('^20.19.0 || >=22.12.0');
      }
    },
  );

  it.each([
    [{}, undefined, 'warn'],
    [{ next: '^15.0.0' }, undefined, 'warn'],
    [{ vite: '^6.4.0' }, undefined, 'warn'],
    [{ vite: '^6 || ^8' }, undefined, 'warn'],
    [{ vite: 'catalog:' }, undefined, 'warn'],
    [{ vite: 'catalog:' }, '^20.19.0 || >=22.12.0', 'error'],
    [{ vite: '^7.0.0' }, undefined, 'error'],
    [{ '@vitejs/plugin-react': '^6.0.0' }, undefined, 'error'],
  ] as const)(
    'classifies Node 18 for %j with engine %s',
    (deps, engine, severity) => {
      const { status, issue } = checkNode('18.16.0', deps, engine);
      expect(status).toBe(severity === 'error' ? 1 : 0);
      expect(issue?.severity).toBe(severity);
    },
  );

  it('reports each problem in a broken Vite project', () => {
    const findings = run({
      'components.json': componentsJson(
        'https://mirror.example/r/{name}.json',
      ),
      'package.json': JSON.stringify({
        dependencies: {
          react: '^19.0.0',
          'react-day-picker': '^9.0.0',
          '@tanstack/react-table': 'catalog:',
        },
      }),
      'src/index.css': '@import "tailwindcss";\n',
      'src/lib/utils.ts': oldCn,
      'src/components/icons/CloseIcon.tsx':
        'export const CloseIcon = () => null;\n',
      'src/App.tsx': `import { CloseIcon } from '@/components/icons/CloseIcon';
export const App = () => (
  <>
    <TooltipContent collisionPadding={16}>Hi</TooltipContent>
    <DropdownMenuItem className="[&>svg]:size-4 text-destructive">Delete</DropdownMenuItem>
    <CloseIcon />
  </>
);
`,
    });
    const ids = findings.map((f) => f.id);

    expect(ids).toEqual(
      expect.arrayContaining([
        'common/registry-url',
        'common/theme-tokens',
        'react/dependencies',
        'react/cn-text-sizes',
        'react/renamed-icons',
      ]),
    );
    const messages = findings.map((f) => f.message);
    expect(messages).toEqual(
      expect.arrayContaining([
        expect.stringContaining('mirror.example'),
        expect.stringContaining('react-day-picker ^9.0.0'),
        expect.stringContaining('collisionPadding'),
        // The '>' inside the class list must not end the tag early.
        expect.stringContaining('DropdownMenuItem colored red'),
      ]),
    );
    // 'catalog:' names no version, so it is not reported as the wrong one.
    expect(messages.join('\n')).not.toContain(
      '@tanstack/react-table',
    );
  });

  it('reads a registry written as { url, headers }', () => {
    const findings = run({
      'components.json': componentsJson({
        url: 'https://mirror.example/r/{name}.json',
        headers: {},
      }),
      'package.json': '{}',
    });
    const url = findings.find((f) => f.id === 'common/registry-url');

    expect(url?.message).toContain(
      'https://mirror.example/r/{name}.json',
    );
  });

  it('finds VD files in a Next.js project without src/', () => {
    const findings = run({
      'components.json': componentsJson(
        'https://vittal.design/r/{name}.json',
      ),
      'package.json': JSON.stringify({
        dependencies: { react: '^19.0.0' },
      }),
      'lib/utils.ts': oldCn,
      'components/icons/SearchIcon.tsx':
        'export const SearchIcon = () => null;\n',
      'app/page.tsx': `export default function Page() {
  return <TooltipContent collisionPadding={16}>Hi</TooltipContent>;
}
`,
    });

    expect(findings.map((f) => f.file)).toEqual(
      expect.arrayContaining([
        'lib/utils.ts',
        'components/icons/SearchIcon.tsx',
        'app/page.tsx',
      ]),
    );
  });
});

describe('vd-doctor renamed icons', () => {
  const migrate =
    'npx shadcn@latest add @vital-design/icon-xmark, update the imports, then delete CloseIcon.tsx';

  function checkIcon(source: string, file = 'src/App.tsx') {
    return run({
      'components.json': componentsJson(
        'https://vittal.design/r/{name}.json',
      ),
      'src/components/icons/CloseIcon.tsx':
        'export const CloseIcon = () => null;',
      [file]: source,
    }).find((finding) => finding.id === 'react/renamed-icons');
  }

  it.each([
    [
      'double quotes',
      'import { CloseIcon } from "@/components/icons/CloseIcon";',
    ],
    [
      'single quotes',
      "import { CloseIcon } from '@/components/icons/CloseIcon';",
    ],
    ['relative path', "import './components/icons/CloseIcon.tsx';"],
    [
      'dynamic import',
      'const load = () => import(/* lazy */ `./components/icons/CloseIcon`);',
    ],
    [
      're-export',
      'export { CloseIcon } from "./components/icons/CloseIcon.js";',
    ],
  ])('counts %s before suggesting removal', (_, source) => {
    expect(
      checkIcon(source),
      'Count module paths and migrate imports before deleting the icon',
    ).toMatchObject({
      message: 'CloseIcon was renamed to XmarkIcon (imported 1 time)',
      fix: migrate,
    });
  });

  it('counts each reference inside the icons directory', () => {
    expect(
      checkIcon(
        "export * from './CloseIcon';\nconst load = () => import('./CloseIcon');",
        'src/components/icons/index.mts',
      ),
    ).toMatchObject({
      message:
        'CloseIcon was renamed to XmarkIcon (imported 2 times)',
      fix: migrate,
    });
  });

  it.each([
    ['no references', 'export const app = null;'],
    [
      'computed path',
      'const load = (name) => import(`./components/icons/${name}`);',
    ],
    [
      'comments and strings',
      `// import '@/components/icons/CloseIcon'
      /* export * from '@/components/icons/CloseIcon' */
      const example = "import '@/components/icons/CloseIcon'";
      import './other/icons/CloseIcon';`,
    ],
  ])('asks for manual review with %s', (_, source) => {
    expect(
      checkIcon(source),
      'A missing literal match cannot prove the icon is unused',
    ).toMatchObject({
      message:
        'CloseIcon was renamed to XmarkIcon (no direct imports found in scanned files)',
      fix: 'Check for references manually before deleting CloseIcon.tsx',
    });
  });
});
