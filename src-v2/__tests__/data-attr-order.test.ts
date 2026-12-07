import * as fs from 'fs';
import * as path from 'path';
import { describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '../..');

const SOURCE_ROOTS = ['src-v2/components', 'src-v2/blocks'];

/**
 * A computed data attribute (`data-size={size}`) written before `{...props}`
 * lets the caller override the value the variant classes were built from.
 * Literal slots (`data-slot="button"`) stay before the spread on purpose:
 * composition passes its own slot through.
 */
export function findResolvedDataAttrOrderViolations(
  source: string,
): { line: number; names: string[] }[] {
  const violations: { line: number; names: string[] }[] = [];

  for (const tag of openingTags(source)) {
    const attrs = dataAttrsAndSpreads(tag.text);
    const spreads = attrs.filter((attr) => attr.kind === 'spread');
    if (spreads.length === 0) continue;

    const lastSpread = Math.max(...spreads.map((attr) => attr.index));
    const names = attrs
      .filter(
        (attr) => attr.kind === 'expr' && attr.index < lastSpread,
      )
      .map((attr) => attr.name);

    if (names.length > 0) {
      violations.push({ line: tag.line, names });
    }
  }

  return violations;
}

function openingTags(
  source: string,
): { line: number; text: string }[] {
  const tags: { line: number; text: string }[] = [];
  let i = 0;

  while (i < source.length) {
    if (source[i] === '<' && /[A-Za-z]/.test(source[i + 1] ?? '')) {
      const start = i;
      let j = i + 1;
      let depth = 0;
      let quote: '"' | "'" | '`' | null = null;

      while (j < source.length) {
        const char = source[j] ?? '';
        if (quote) {
          if (char === '\\') {
            j += 2;
            continue;
          }
          if (char === quote) quote = null;
        } else if (char === '"' || char === "'" || char === '`') {
          quote = char;
        } else if (char === '{') {
          depth += 1;
        } else if (char === '}' && depth > 0) {
          depth -= 1;
        } else if (char === '>' && depth === 0) {
          tags.push({
            line: source.slice(0, start).split('\n').length,
            text: source.slice(start, j + 1),
          });
          i = j;
          break;
        }
        j += 1;
      }
    }
    i += 1;
  }

  return tags;
}

function dataAttrsAndSpreads(
  tag: string,
): { kind: 'expr' | 'spread'; name: string; index: number }[] {
  const found: {
    kind: 'expr' | 'spread';
    name: string;
    index: number;
  }[] = [];
  const pattern =
    /\b(data-[a-z0-9-]+)\s*=\s*(\{|"[^"]*"|'[^']*')|\{\.{3}[A-Za-z0-9_]+\}/g;

  for (const match of tag.matchAll(pattern)) {
    const token = match[0] ?? '';
    if (token.startsWith('{...')) {
      found.push({
        kind: 'spread',
        name: token,
        index: match.index ?? 0,
      });
      continue;
    }
    const value = match[2] ?? '';
    if (value.startsWith('{')) {
      found.push({
        kind: 'expr',
        name: match[1] ?? token,
        index: match.index ?? 0,
      });
    }
  }

  return found;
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
      if (entry.name.endsWith('.vrt.test.tsx')) continue;
      files.push(full);
    }
  };

  for (const root of SOURCE_ROOTS) {
    walk(path.join(ROOT, root));
  }

  return files;
}

function formatViolation(
  file: string,
  line: number,
  names: string[],
): string {
  return (
    `${file}:${line} Put resolved ${names.join(', ')} after the props spread. ` +
    'A passed data attribute must not disagree with the prop the classes use. ' +
    'See Button: data-slot stays before {...buttonProps}; data-size, data-variant, and data-theme come after it.'
  );
}

describe('resolved data attribute order', () => {
  // Reproduces the Button shape from b3ba9a7b.
  it('flags computed data attributes written before the props spread', () => {
    const source = `
      <BaseButton
        ref={ref}
        type={type}
        data-slot="button"
        data-variant={variant}
        data-size={size}
        data-theme={theme}
        disabled={disabled}
        className={className}
        {...buttonProps}
      >
    `;

    expect(findResolvedDataAttrOrderViolations(source)).toEqual([
      {
        line: 2,
        names: ['data-variant', 'data-size', 'data-theme'],
      },
    ]);
  });

  it('accepts computed data attributes written after the props spread', () => {
    const source = `
      <BaseButton
        ref={ref}
        type={type}
        data-slot="button"
        disabled={disabled}
        className={className}
        {...buttonProps}
        data-variant={variant}
        data-size={size}
        data-theme={theme}
      >
    `;

    expect(findResolvedDataAttrOrderViolations(source)).toEqual([]);
  });

  it('keeps computed data attributes after the props spread', () => {
    const violations: string[] = [];

    for (const file of componentSources()) {
      const source = fs.readFileSync(file, 'utf-8');
      for (const hit of findResolvedDataAttrOrderViolations(source)) {
        violations.push(
          formatViolation(
            path.relative(ROOT, file),
            hit.line,
            hit.names,
          ),
        );
      }
    }

    expect(violations, violations.join('\n')).toEqual([]);
  });
});
