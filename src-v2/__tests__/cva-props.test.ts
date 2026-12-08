import * as fs from 'fs';
import * as path from 'path';
import { describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '../..');

/**
 * `VariantProps` includes `| null` so `cva()` can clear a default.
 * Public props have to go through `CvaProps`, which strips null.
 * `VariantProps<` is only allowed on an alias named `*Variants`.
 */
export function variantPropsOutsideVariantsAlias(
  source: string,
): { line: number; alias: string }[] {
  const hits: { line: number; alias: string }[] = [];
  const pattern = /VariantProps\s*</g;

  for (const match of source.matchAll(pattern)) {
    const index = match.index ?? 0;
    const before = source.slice(0, index);
    const aliases = [...before.matchAll(/export type (\w+)/g)];
    const alias = aliases.at(-1)?.[1] ?? '(no alias)';
    if (alias.endsWith('Variants')) continue;
    hits.push({
      line: before.split('\n').length,
      alias,
    });
  }

  return hits;
}

function componentSources(): string[] {
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, {
      withFileTypes: true,
    })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === 'examples') continue;
        walk(full);
        continue;
      }
      if (!entry.name.endsWith('.tsx')) continue;
      if (/\.(test|stories)\.tsx$/.test(entry.name)) continue;
      files.push(full);
    }
  };
  walk(path.join(ROOT, 'src-v2/components'));
  walk(path.join(ROOT, 'src-v2/blocks'));
  return files;
}

describe('CvaProps instead of raw VariantProps', () => {
  // Reproduces the SidebarMenuButtonProps shape from 97d7b870.
  it('flags a props alias that intersects raw VariantProps', () => {
    const source = `
      export type SidebarMenuButtonProps =
        useRender.ComponentProps<'button'> &
          VariantProps<typeof sidebarMenuButtonVariants> & {
            isActive?: boolean;
          };
    `;

    expect(
      variantPropsOutsideVariantsAlias(source).map(
        (hit) => hit.alias,
      ),
    ).toContain('SidebarMenuButtonProps');
  });

  it('accepts a *Variants alias feeding CvaProps', () => {
    const source = `
      export type ButtonVariants = VariantProps<typeof buttonVariants>;
      export type ButtonProps = CvaProps<ButtonVariants>;
    `;

    expect(variantPropsOutsideVariantsAlias(source)).toEqual([]);
  });

  it('keeps VariantProps off public props aliases', () => {
    const violations: string[] = [];

    for (const file of componentSources()) {
      const source = fs.readFileSync(file, 'utf-8');
      for (const hit of variantPropsOutsideVariantsAlias(source)) {
        violations.push(
          `${path.relative(ROOT, file)}:${hit.line} ${hit.alias} intersects raw VariantProps, which includes null. ` +
            `Export a *Variants alias and use CvaProps<ThatVariants> on the props type.`,
        );
      }
    }

    expect(violations, violations.join('\n')).toEqual([]);
  });
});
