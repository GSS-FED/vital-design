import { execFile } from 'node:child_process';
import {
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { promisify } from 'node:util';
import { describe, expect, it } from 'vitest';

const doctor = resolve(__dirname, '../../registry/vd-doctor.mjs');
// Load the standalone CLI with Node so Vite does not prepend code before its shebang.
const { normalize } = createRequire(import.meta.url)(doctor) as {
  normalize: (source: string) => string;
};

// Minimal registry / installed pairs, including the three collisions in 4c02fa43.
const changes = [
  ['Call', 'f(a,b)', 'f(a)(b)'],
  ['Comparison', 'a < b', 'a > b'],
  ['Label', '"A B"', '"B A"'],
  ['Operator', 'a || b', 'a | b'],
] as const;

describe('vd-doctor file comparison', () => {
  it.each([
    ...changes,
    [
      'Mixed grouping',
      '{a && (<X/> || <Y/>)}',
      '{a && <X/> || <Y/>}',
    ],
    ['JSX operator', '{a ?? (<X/>)}', '{a && (<X/>)}'],
    [
      'JSX call',
      '{a && (<X v={f(a,b)}/>)}',
      '{a && (<X v={f(a)(b)}/>)}',
    ],
    [
      'JSX text',
      'const x = (<X title="A B"/>);',
      'const x = (<X title="B A"/>);',
    ],
    ['JSX space', '<p>A{" "}<B/></p>', '<p>A<B/></p>'],
    [
      'Continuation',
      'const x = (<X/> || b)()',
      'const x = <X/> || b()',
    ],
    ['Branch call', 'a ? b : (c || d)()', 'a ? b : c || d()'],
    [
      'Comma in initializer',
      'const x = (<X/>, y=1);',
      'const x = <X/>, y=1;',
    ],
    ['Arguments', 'f(a,b)', 'f((a,b))'],
    ['Comma expression', 'run(() => (a,b))', 'run(() => a,b)'],
    ['Arrow body', '() => ({})', '() => {}'],
    ['Grouping', '(a + b) * c', 'a + (b * c)'],
    ['JSX label', '<p title="A B"/>', '<p title="B A"/>'],
    [
      'Comparison in cn',
      'cn("A B" === label)',
      'cn("B A" === label)',
    ],
    ['Spaces', '"A  B"', '"A B"'],
    ['Comment text', '"a // b"', '"a // c"'],
    ['Path string', '"@/icons/X"', '"@/components/icons/X"'],
    ['Import', "import X from '@/a/X'", "import X from '@/b/X'"],
    [
      'Class',
      '<p className="flex p-2"/>',
      '<p className="flex p-4"/>',
    ],
    ['Prop order', '<P a b/>', '<P b a/>'],
    ['Nested label', 'cn(label("A B"))', 'cn(label("B A"))'],
  ] as const)('reports %s changes', (_, original, edited) => {
    expect(
      normalize(edited),
      'Preserve operators, delimiters and literal text in normalize().',
    ).not.toEqual(normalize(original));
  });

  it.each([
    [
      'JSX fallback',
      '{x ?? y ?? (<X data-id="a"/>)}',
      '{x ?? y ?? <X data-id="a"/>}',
    ],
    ['JSX child', '{ok && (<X>{v}</X>)}', '{ok && <X>{v}</X>}'],
    [
      'JSX initializer',
      'const x = (<col style={{width:f()}}/>); const y=1',
      'const x = <col style={{width:f()}}/>; const y=1',
    ],
    [
      'ASI initializer',
      'const x = (<X/>); return x',
      'const x = (<X/>)\nreturn x',
    ],
    [
      'ASI branch',
      'const x = a ? b : (c); return x',
      'const x = a ? b : (c)\nreturn x',
    ],
    [
      'Short branch',
      'const x = a ? b : (c); return x',
      'const x = a ? b : c\nreturn x',
    ],
    [
      'formatting',
      '/* header */ f(\n  "A B", // label\n  a < b,\n);',
      "f('A B',a<b)",
    ],
    [
      'type layout',
      'type T<X,> = | X | null;',
      'type T<X> = X | null',
    ],
    [
      'JSX wrapping',
      'return (a ? (<X />) : (<Y />));',
      'return a ? <X/> : <Y/>',
    ],
    [
      'arrow parameters',
      'list.map((x) => x.id)',
      'list.map(x => x.id)',
    ],
    ['arrow wrapping', 'f(x => (x ? a : b))', 'f(x => x ? a : b)'],
    [
      'template expressions',
      '`value ${x("A B")}`',
      "`value ${x('A B')}`",
    ],
    ['member access', 'x\n .f( a || b )', 'x.f(a||b);'],
    [
      'JSX classes',
      '<div className="p-2 flex" />',
      "<div className='flex p-2'/>",
    ],
    [
      'JSX expression',
      '<P className={"flex p-2"}/>',
      '<P className={"p-2 flex"}/>',
    ],
    ['cn classes', "cn(large, 'p-2 flex')", 'cn(large, "flex p-2",)'],
  ])('ignores %s', (_, original, formatted) => {
    expect(
      normalize(formatted),
      'Ignore formatting without discarding meaningful tokens.',
    ).toEqual(normalize(original));
  });

  it('lists only changed files in the CLI registry comparison', async () => {
    const pairs = [
      ...changes,
      ['Formatted', '/* header */ f("A B", b,);', "f('A B',\n b)"],
      [
        'Button',
        'export const Button = 1;',
        'export const Button = 1',
      ],
      [
        'UseButton',
        "import { Button } from '@/components/button/Button';",
        'import { Button } from "@/components/ui/Button"',
      ],
    ] as const;
    const files = pairs.map(([name, content]) => ({
      path: `src-v2/components/${name.toLowerCase()}/${name}.tsx`,
      type: 'registry:ui',
      content,
    }));
    const item = { name: 'sample', files };
    const server = createServer((req, res) => {
      if (req.url === '/registry.json')
        res.end(JSON.stringify({ items: [item] }));
      else if (req.url === '/sample.json')
        res.end(JSON.stringify(item));
      else res.writeHead(404).end();
    });
    const cwd = mkdtempSync(join(tmpdir(), 'vd-drift-'));
    try {
      await new Promise<void>((resolve) =>
        server.listen(0, '127.0.0.1', resolve),
      );
      const { port } = server.address() as AddressInfo;
      const url = `http://127.0.0.1:${port}/{name}.json`;
      writeFileSync(
        join(cwd, 'components.json'),
        JSON.stringify({
          aliases: { ui: '@/components/ui' },
          registries: { '@vital-design': url },
        }),
      );
      const ui = 'src/components/ui';
      mkdirSync(join(cwd, ui), { recursive: true });
      writeFileSync(
        join(cwd, 'src/index.css'),
        ':root { --app-canvas: white; --border-overlap: 0; --text-caption-2: 1rem; }',
      );
      for (const [name, , local] of pairs)
        writeFileSync(join(cwd, ui, name + '.tsx'), local);
      const { stdout } = await promisify(execFile)(
        process.execPath,
        [doctor, '--json'],
        {
          cwd,
          env: { ...process.env, VD_DOCTOR_REGISTRY: url },
        },
      );
      const findings = JSON.parse(stdout) as {
        id: string;
        file: string;
        item: string;
      }[];
      const drift = findings.filter(
        (f) => f.id === 'react/vd-files-drift',
      );
      expect(
        drift.map(({ file, item }) => [file, item]),
        'Check normalize() and shadcn import mappings. Report every edit and skip formatting-only changes.',
      ).toEqual(
        changes.map(([name]) => [`${ui}/${name}.tsx`, 'sample']),
      );
    } finally {
      server.close();
      rmSync(cwd, { recursive: true, force: true });
    }
  });
});
