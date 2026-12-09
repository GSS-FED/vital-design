import { execFileSync } from 'child_process';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { afterAll, describe, expect, it } from 'vitest';

const repoRoot = path.resolve(__dirname, '../..');
const pluginPath = path.join(repoRoot, 'vital-design.lint.mjs');
const lintJson = JSON.parse(
  fs.readFileSync(
    path.join(repoRoot, 'vital-design.lint.json'),
    'utf8',
  ),
) as Record<string, unknown>;
const oxlintBin = path.join(repoRoot, 'node_modules/.bin/oxlint');
const shadcnLintPath = require.resolve('@shadcn/lint', {
  paths: [repoRoot],
});

const dirs: string[] = [];

type Diagnostic = { code: string; message: string; filename: string };

function runLint(files: Record<string, string>): Diagnostic[] {
  const dir = fs.mkdtempSync(
    path.join(os.tmpdir(), 'vd-lint-strict-'),
  );
  dirs.push(dir);
  const cfg = {
    ...lintJson,
    categories: { correctness: 'off' },
    jsPlugins: [shadcnLintPath, pluginPath],
  };
  fs.writeFileSync(
    path.join(dir, '.oxlintrc.json'),
    JSON.stringify(cfg),
  );
  for (const [file, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, file)), {
      recursive: true,
    });
    fs.writeFileSync(path.join(dir, file), text);
  }
  let out = '';
  try {
    out = execFileSync(
      oxlintBin,
      ['-c', '.oxlintrc.json', '-f', 'json', 'src'],
      {
        cwd: dir,
        encoding: 'utf8',
      },
    );
  } catch (err) {
    out = (err as { stdout?: string }).stdout ?? '';
  }
  const parsed = JSON.parse(out) as { diagnostics?: Diagnostic[] };
  return parsed.diagnostics ?? [];
}

afterAll(() => {
  for (const d of dirs)
    fs.rmSync(d, { recursive: true, force: true });
});

describe('vital-design strict design lint', () => {
  it('catches hardcoded class colors, white/black, default/arbitrary text sizes, and font-semibold', () => {
    const diagnostics = runLint({
      'src/BadPage.tsx': `
export function BadPage() {
  return (
    <div className="bg-[#123456] text-[rgb(1,2,3)] bg-white text-black bg-gray-500 text-sm text-2xl text-[13px] font-semibold bg-[linear-gradient(90deg,#fff,#000)]">
      <svg fill="#ff0000" />
    </div>
  );
}
`,
    });

    const messages = diagnostics.map(
      (d) => `${d.code}: ${d.message}`,
    );
    expect(messages.some((m) => m.includes('bg-[#123456]'))).toBe(
      true,
    );
    expect(
      messages.some((m) => m.includes('text-[rgb(1,2,3)]')),
    ).toBe(true);
    expect(messages.some((m) => m.includes('linear-gradient'))).toBe(
      true,
    );
    expect(messages.some((m) => m.includes('bg-gray-500'))).toBe(
      true,
    );
    expect(messages.some((m) => m.includes('bg-white'))).toBe(true);
    expect(messages.some((m) => m.includes('text-black'))).toBe(true);
    expect(messages.some((m) => m.includes('text-sm'))).toBe(true);
    expect(messages.some((m) => m.includes('text-2xl'))).toBe(true);
    expect(messages.some((m) => m.includes('text-[13px]'))).toBe(
      true,
    );
    expect(messages.some((m) => m.includes('font-semibold'))).toBe(
      true,
    );
    expect(messages.some((m) => m.includes('#ff0000'))).toBe(true);
  });

  it('allows VD tokens, text-white, inline style objects, and skips components/ui and vd-doctor', () => {
    const diagnostics = runLint({
      'src/GoodPage.tsx': `
export function GoodPage() {
  return (
    <div className="bg-app-canvas border-border text-h1 text-caption-2 text-grayscale-opacity-800">
      <span className="bg-grayscale-700 text-white" style={{ color: '#abcdef' }}>ok</span>
    </div>
  );
}
`,
      'src/components/ui/Button.tsx': `
export function Button() {
  return <button className="bg-white text-sm text-[13px] font-semibold" />;
}
`,
      'scripts/vd-doctor.mjs': `
export const msg = 'Avatar sized with w-5 text-[10px]';
`,
    });
    expect(diagnostics).toEqual([]);
  });
});
