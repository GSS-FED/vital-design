import * as fs from 'fs';
import * as path from 'path';
import { describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '../..');

const SOURCE_ROOTS = [
  'src-v2/components',
  'src-v2/blocks',
  'src-v2/hooks',
];

const HOOK_CALL = /\b(?:React\.)?use[A-Z]\w*\s*(?:<[^;]*>)?\s*\(/g;

/**
 * A module that calls a hook has to be a Client Component, or a Next.js
 * server component that imports the installed file fails at build.
 * Literal `data-slot` order is a different check; this one only cares
 * that `'use client'` is the first statement.
 */
export function missingUseClientDirective(source: string): boolean {
  const code = stripComments(source);
  if (!HOOK_CALL.test(code)) return false;
  HOOK_CALL.lastIndex = 0;
  return !/^['"]use client['"]/.test(code.trimStart());
}

function stripComments(source: string): string {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, (comment) =>
      comment.replace(/[^\n]/g, ' '),
    )
    .replace(/(^|[^:\\])\/\/.*$/gm, '$1');
}

function sourceFiles(): string[] {
  const files: string[] = [];

  const walk = (dir: string) => {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, {
      withFileTypes: true,
    })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === 'examples') continue;
        walk(full);
        continue;
      }
      if (!/\.tsx?$/.test(entry.name)) continue;
      if (/\.(test|stories)\.tsx?$/.test(entry.name)) continue;
      if (entry.name.includes('.vrt.test.')) continue;
      files.push(full);
    }
  };

  for (const root of SOURCE_ROOTS) {
    walk(path.join(ROOT, root));
  }

  return files;
}

describe('use client on hook modules', () => {
  // Reproduces the PasswordInput shape from f57bbbd8.
  it('flags a hook module that has no use client directive', () => {
    const source = `
      import { useState } from 'react';

      export function PasswordInput() {
        const [visible, setVisible] = useState(false);
        return setVisible(visible);
      }
    `;

    expect(missingUseClientDirective(source)).toBe(true);
  });

  it('accepts a hook module once the directive is the first statement', () => {
    const fixed = `'use client';\n\nimport { useState } from 'react';\n\nexport function Example() {\n  const [open, setOpen] = useState(false);\n  return setOpen(open);\n}\n`;

    expect(missingUseClientDirective(fixed)).toBe(false);
  });

  it('does not flag a module that only mentions a hook in a type position', () => {
    const typesOnly = `import { useRender } from '@base-ui/react/use-render';\n\nexport type Props = useRender.ComponentProps<'a'>;\n`;

    expect(missingUseClientDirective(typesOnly)).toBe(false);
  });

  it('requires use client on registry source that calls a hook', () => {
    const violations: string[] = [];

    for (const file of sourceFiles()) {
      const source = fs.readFileSync(file, 'utf-8');
      if (!missingUseClientDirective(source)) continue;
      violations.push(
        `${path.relative(ROOT, file)}: add 'use client' as the first statement. This file calls a hook, so a Next.js server component cannot import it until the file is a Client Component.`,
      );
    }

    expect(violations, violations.join('\n')).toEqual([]);
  });
});
