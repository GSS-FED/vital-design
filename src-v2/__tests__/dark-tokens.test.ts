import { execFileSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import { beforeAll, describe, expect, it } from 'vitest';

// Read the theme the way consumers install it. Importing
// registry/vital-theme-vars.ts would pull a tsconfig.node file into the root
// project and fail `tsc` with TS6305.
const registry = JSON.parse(
  fs.readFileSync(
    path.resolve(__dirname, '../../registry.json'),
    'utf8',
  ),
) as {
  items: {
    name: string;
    cssVars?: Record<
      'theme' | 'light' | 'dark',
      Record<string, string>
    >;
    css?: Record<string, Record<string, Record<string, string>>>;
  }[];
};
const theme = registry.items.find(
  (item) => item.name === 'vital-theme',
);

describe('dark color tokens', () => {
  const { light, dark } = theme!.cssVars!;

  it('keeps light values and only overrides existing names', () => {
    expect(light['primary-500']).toBe('#0E86FE');
    expect(light.background).toBe('#FFFFFF');
    expect(dark['primary-500']).toBe('#33CFFF');

    for (const name of Object.keys(dark)) {
      expect(name.startsWith('dark-')).toBe(false);
      expect(light).toHaveProperty(name);
      expect(dark[name]).not.toBe(light[name]);
    }
  });

  it('applies the Figma primitive ramps and alias semantics', () => {
    expect(dark['grayscale-100']).toBe('#2A2A2D');
    expect(dark['grayscale-900']).toBe('#FFFFFF');
    expect(dark['grayscale-opacity-100']).toBe(
      'rgba(255, 255, 255, 0.03)',
    );
    expect(dark['grayscale-opacity-900']).toBe('#FFFFFF');
    expect(dark['destructive-100']).toBe('#593A35');
    expect(dark.foreground).toBe('#FFFFFF');
    expect(dark.background).toBe('#232327');
    expect(dark.card).toBe('#232327');
    expect(dark.popover).toBe('#232327');
    expect(dark.primary).toBe('#33CFFF');
    expect(dark['sidebar-accent']).toBe('#354151');
    expect(dark['text-tertiary']).toBe('rgba(255, 255, 255, 0.55)');
    expect(dark['grayscale-opacity-150']).toBe(
      'rgba(255, 255, 255, 0.05)',
    );
    expect(dark.border).toBe('rgba(255, 255, 255, 0.08)');
    expect(dark['border-overlap']).toBe('#444447');
    expect(dark.input).toBe('#444447');
  });

  it('leaves tokens without a dark source on the light value', () => {
    expect(dark['destructive-500']).toBeUndefined();
    expect(light['destructive-500']).toBe('#EB5000');
    expect(dark['success-500']).toBeUndefined();
    expect(dark['primary-foreground']).toBeUndefined();
    expect(dark['avatar-tiffany-fg']).toBeUndefined();
    expect(dark['tag-teal-solid']).toBeUndefined();
  });
});

it('applies the same .dark styles in the theme and globals.css', () => {
  const globals = fs.readFileSync(
    path.resolve(__dirname, '../styles/globals.css'),
    'utf8',
  );
  const block = /\.dark \{([^}]*)\}/.exec(globals)![1]!;
  const styles: Record<string, string> = {};
  for (const [, property, value] of block.matchAll(
    /([\w-]+):\s*([^;]+);/g,
  )) {
    styles[property!] = value!;
  }

  expect(styles['color-scheme']).toBe('dark');
  expect(theme!.css!['@layer base']!['.dark']).toEqual(styles);
});

function parseCssVars(
  css: string,
  selector: string,
): Record<string, string> {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = new RegExp(`${escaped}\\s*\\{([^}]*)\\}`).exec(css);
  expect(match, `missing ${selector} block`).not.toBeNull();
  const vars: Record<string, string> = {};
  for (const [, name, value] of match![1]!.matchAll(
    /--([\w-]+):\s*([^;]+);/g,
  )) {
    vars[name!] = value!.trim();
  }
  return vars;
}

describe('non-Tailwind token outputs (tokens.css & tokens.json)', () => {
  const repoRoot = path.resolve(__dirname, '../..');
  const tokensDir = path.resolve(__dirname, '../styles/tokens');
  let tokensCss = '';
  let tokensJson: {
    light: Record<string, string>;
    dark: Record<string, string>;
    types: Record<string, string>;
  };

  beforeAll(() => {
    execFileSync(
      process.execPath,
      ['--import', 'tsx', './scripts/build-tokens.ts', 'css', 'json'],
      { cwd: repoRoot },
    );
    tokensCss = fs.readFileSync(
      path.join(tokensDir, 'tokens.css'),
      'utf8',
    );
    tokensJson = JSON.parse(
      fs.readFileSync(path.join(tokensDir, 'tokens.json'), 'utf8'),
    ) as typeof tokensJson;
  });

  it('emits pure standard CSS (:root / .dark) with no Tailwind @theme block', () => {
    expect(tokensCss).not.toMatch(/@theme\b/);

    const rootVars = parseCssVars(tokensCss, ':root');
    const darkVars = parseCssVars(tokensCss, '.dark');
    const expectedLight = {
      ...theme!.cssVars!.light,
      ...theme!.cssVars!.theme,
    };

    // Non-color tokens previously trapped in @theme inline must be in :root.
    expect(rootVars['radius-sm']).toBe('4px');
    expect(rootVars['radius-lg']).toBe('15px');
    expect(rootVars['shadow-emphasis']).toBe(
      '0 6px 20px -2px rgba(35, 35, 50, 0.25)',
    );
    expect(rootVars['gradient-primary-button']).toContain(
      'linear-gradient',
    );
    expect(rootVars['font-sans']).toContain('Roboto');

    expect(rootVars).toEqual(expectedLight);
    expect(darkVars).toEqual(theme!.cssVars!.dark);
  });

  it('emits tokens.json matching tokens.css and carrying DTCG types', () => {
    const rootVars = parseCssVars(tokensCss, ':root');
    const darkVars = parseCssVars(tokensCss, '.dark');

    expect(tokensJson.light).toEqual(rootVars);
    expect(tokensJson.dark).toEqual(darkVars);
    expect(Object.keys(tokensJson.types).sort()).toEqual(
      Object.keys(tokensJson.light).sort(),
    );
    expect(tokensJson.types['primary-500']).toBe('color');
    expect(tokensJson.types['radius-sm']).toBe('dimension');
    expect(tokensJson.types['font-sans']).toBe('fontFamily');
    expect(tokensJson.types['shadow-emphasis']).toBe('string');
  });
});
