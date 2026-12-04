// Builds dist/host/: the contract as files a page can load by URL, without
// installing the package. The docs site serves them at /vital-ui/v0/.
// - tokens.css, styles.css and styles/<component>.css, each with its
//   @imports inlined so the browser makes one request per file;
// - primitives.js and verify.js as ES modules. @ui-sdk/core is not bundled:
//   it's imported from esm.sh at the version this package is tested with,
//   the same copy esm.sh serves to @ui-sdk/web, react and svelte.
// - llms.txt and support.yaml;
// - icons.css, icons.json and icons/<name>.svg (scripts/build-icons.ts).
// Run `pnpm run build` first (tokens.css, icons and llms.txt).
import {
  copyFileSync,
  cpSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

const pkgDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(pkgDir, 'dist/host');
const stylesDir = join(pkgDir, 'src/styles');
const pkg = JSON.parse(
  readFileSync(join(pkgDir, 'package.json'), 'utf8'),
) as { devDependencies: Record<string, string> };
const uiSdkVersion = pkg.devDependencies['@ui-sdk/core'];

rmSync(outDir, { recursive: true, force: true });
mkdirSync(join(outDir, 'styles'), { recursive: true });

/** The file with each `@import './x.css';` replaced by x.css, once per file. */
function inline(file: string, seen = new Set<string>()): string {
  seen.add(file);
  return readFileSync(file, 'utf8').replace(
    /^@import '(\.\/[^']+\.css)';\n/gm,
    (_, path: string) => {
      const target = join(dirname(file), path);
      return seen.has(target) ? '' : inline(target, seen);
    },
  );
}

const header = (name: string) =>
  `/* Vital UI v0 (experimental): ${name}. Generated; do not edit. */\n`;

copyFileSync(
  join(pkgDir, 'dist/tokens.css'),
  join(outDir, 'tokens.css'),
);
writeFileSync(
  join(outDir, 'styles.css'),
  header('every component') + inline(join(stylesDir, 'index.css')),
);
for (const file of readdirSync(stylesDir)) {
  if (!file.endsWith('.css') || file === 'index.css') continue;
  writeFileSync(
    join(outDir, 'styles', file),
    header(file.replace('.css', '')) + inline(join(stylesDir, file)),
  );
}

await build({
  configFile: false,
  root: pkgDir,
  logLevel: 'warn',
  css: { postcss: {} },
  build: {
    outDir,
    emptyOutDir: false,
    minify: false,
    target: 'es2022',
    lib: {
      entry: {
        primitives: join(pkgDir, 'src/primitives/index.ts'),
        verify: join(pkgDir, 'src/verify.ts'),
      },
      formats: ['es'],
      fileName: (_, name) => `${name}.js`,
    },
    rollupOptions: {
      external: /^@ui-sdk\//,
      output: {
        paths: (id) =>
          id.replace(
            /^@ui-sdk\/([^/]+)/,
            `https://esm.sh/@ui-sdk/$1@${uiSdkVersion}`,
          ),
      },
    },
  },
});

for (const file of ['dist/llms.txt', 'support.yaml']) {
  copyFileSync(
    join(pkgDir, file),
    join(outDir, file.replace('dist/', '')),
  );
}

for (const file of ['icons.css', 'icons.json'])
  copyFileSync(join(pkgDir, 'dist', file), join(outDir, file));
cpSync(join(pkgDir, 'dist/icons'), join(outDir, 'icons'), {
  recursive: true,
});
