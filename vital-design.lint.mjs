// Plain JS shipped to consumer projects with no dependencies, so AST nodes are
// untyped and the type-aware no-unsafe-* rules flag every access.
/* oxlint-disable typescript/no-unsafe-assignment, typescript/no-unsafe-call, typescript/no-unsafe-member-access */
// Oxlint rules for Vittal Design that @shadcn/lint has no option for.
// vital-design.lint.json loads this file; install both with
// npx shadcn@latest add @vital-design/vital-design-lint

// Tailwind's default sizes and the VD type scale step closest to each.
const DEFAULT_SIZES = {
  xs: 'text-caption-2',
  sm: 'text-body',
  base: 'text-h3',
  lg: 'text-h3',
  xl: 'text-h2',
};
const SCALE =
  'text-h1, text-h2, text-h3, text-body, text-caption-1, text-caption-2';

// A class in a string, with variants (md:, hover:), an opacity or line-height
// modifier (/80), and ! on either side.
const classPattern = (body) =>
  new RegExp(
    `(?<=^|[\\s:'"\`])!?(?:${body})(?:/[\\w.[\\]-]+)?!?(?=$|[\\s'"\`])`,
    'g',
  );

// Reports every match of `pattern` in string literals and template strings,
// so class lists outside className (maps, cn() arguments) are checked too.
const classRule = (description, pattern, message) => ({
  meta: {
    type: 'problem',
    docs: {
      description,
      url: 'https://vittal.design/docs/getting-started/design-lint',
    },
  },
  create(context) {
    const check = (node, text) => {
      for (const m of text.matchAll(pattern))
        context.report({ node, message: message(m) });
    };
    return {
      Literal(node) {
        if (typeof node.value === 'string') check(node, node.value);
      },
      TemplateElement(node) {
        check(node, node.value.cooked ?? node.value.raw);
      },
    };
  },
});

export default {
  meta: { name: 'vital-design' },
  rules: {
    'no-default-text-size': classRule(
      "Use the VD type scale (text-h1 … text-caption-2), not Tailwind's default or arbitrary sizes",
      classPattern(
        'text-(?:(xs|sm|base|lg|xl|[2-9]xl)|\\[(?:\\d+(?:\\.\\d+)?(?:px|rem|em|pt)|length:[^\\]]+)\\])',
      ),
      (m) =>
        m[1]
          ? `"${m[0]}" is a Tailwind default size. Use the VD type scale: ${DEFAULT_SIZES[m[1]] ?? 'text-h1'} (${SCALE}).`
          : `"${m[0]}" is an arbitrary font size. Use the VD type scale (${SCALE}).`,
    ),
    'no-white-black': classRule(
      'Use theme colors for surfaces and text, not fixed white or black',
      classPattern(
        '(?:bg|border|ring|fill|stroke)-(?:white|black)|text-black',
      ),
      (m) =>
        `"${m[0]}" stays white or black in dark mode. Use a theme color such as bg-background, text-foreground, or border-border. text-white on dark or colored surfaces is fine.`,
    ),
    'no-font-semibold': classRule(
      'Use font-normal, font-medium, or font-bold (H1 only), not font-semibold',
      classPattern('font-semibold'),
      (m) =>
        `"${m[0]}" is not in the VD typography weight scale. Use font-medium (or font-bold for H1).`,
    ),
  },
};
