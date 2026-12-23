import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { resolve } from 'node:path';
import { ExternalPackageIconLoader } from 'unplugin-icons/loaders';
import Icons from 'unplugin-icons/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [
    react(),
    svelte(),
    tailwindcss(),
    // Vittal Design icons as React components (test/icon-integrations.test.tsx),
    // the way a Vite project would load them from @fed/vital-ui/icons.json.
    // The loader names the collection after the package; `vd` keeps the
    // prefix the Tailwind plugin uses: import BellIcon from '~icons/vd/bell'.
    Icons({
      compiler: 'jsx',
      jsx: 'react',
      customCollections: {
        vd: ExternalPackageIconLoader('@fed/vital-ui')['vital-ui'],
      },
    }),
  ],
  // Images the src-v2 docs examples load, such as /images/ray.jpg.
  publicDir: resolve(__dirname, '../../src-v2/public'),
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: {
      // src-v2 components, for comparing their slots with the contract
      // (test/src-v2-slots.test.tsx); they import each other through @/.
      '@': resolve(__dirname, '../../src-v2'),
      '@fed/vital-ui/tokens.css': resolve(
        __dirname,
        'dist/tokens.css',
      ),
      '@fed/vital-ui/styles.css': resolve(
        __dirname,
        'src/styles/index.css',
      ),
      '@fed/vital-ui/icons.css': resolve(__dirname, 'dist/icons.css'),
      '@fed/vital-ui/styles': resolve(__dirname, 'src/styles'),
      '@fed/vital-ui/primitives': resolve(
        __dirname,
        'src/primitives/index.ts',
      ),
    },
  },
  optimizeDeps: {
    // @ui-sdk/svelte ships uncompiled .svelte files for vite-plugin-svelte to
    // compile, so it can't be pre-bundled. Exclude @ui-sdk/core with it so
    // every binding and our primitives share one copy of the core runtime.
    exclude: ['@ui-sdk/svelte', '@ui-sdk/core'],
    include: [
      '@ui-sdk/react/button',
      '@ui-sdk/react/toggle',
      '@ui-sdk/react/pagination',
      '@ui-sdk/react/combobox',
      '@ui-sdk/react/calendar',
      '@ui-sdk/react/date-picker',
      '@ui-sdk/react/time-input',
      '@ui-sdk/react/autocomplete',
      '@ui-sdk/react/segmented-control',
      '@ui-sdk/react/toolbar',
      '@ui-sdk/react/progress',
      '@ui-sdk/react/slider',
      '@ui-sdk/react/toast',
      '@ui-sdk/react/number-input',
      '@ui-sdk/react/avatar',
      '@ui-sdk/react/checkbox',
      '@ui-sdk/react/dialog',
      '@ui-sdk/react/field',
      '@ui-sdk/react/input',
      '@ui-sdk/react/menu',
      '@ui-sdk/react/popover',
      '@ui-sdk/react/primitive',
      '@ui-sdk/react/radio',
      '@ui-sdk/react/select',
      '@ui-sdk/react/separator',
      '@ui-sdk/react/switch',
      '@ui-sdk/react/tabs',
      '@ui-sdk/react/textarea',
      '@ui-sdk/react/tooltip',
      '@ui-sdk/web',
      '@ui-sdk/web/button',
      '@ui-sdk/web/toggle',
      '@ui-sdk/web/pagination',
      '@ui-sdk/web/combobox',
      '@ui-sdk/web/calendar',
      '@ui-sdk/web/date-picker',
      '@ui-sdk/web/time-input',
      '@ui-sdk/web/autocomplete',
      '@ui-sdk/web/segmented-control',
      '@ui-sdk/web/toolbar',
      '@ui-sdk/web/progress',
      '@ui-sdk/web/slider',
      '@ui-sdk/web/toast',
      '@ui-sdk/web/number-input',
      '@ui-sdk/web/avatar',
      '@ui-sdk/web/checkbox',
      '@ui-sdk/web/dialog',
      '@ui-sdk/web/field',
      '@ui-sdk/web/input',
      '@ui-sdk/web/menu',
      '@ui-sdk/web/popover',
      '@ui-sdk/web/radio',
      '@ui-sdk/web/select',
      '@ui-sdk/web/separator',
      '@ui-sdk/web/switch',
      '@ui-sdk/web/tabs',
      '@ui-sdk/web/textarea',
      '@ui-sdk/web/tooltip',
    ],
  },
  test: {
    include: ['test/**/*.test.{ts,tsx}'],
    // Checks that need a server-like environment run in vitest.node.config.ts.
    exclude: ['test/**/*.node.test.ts'],
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [
        {
          browser: 'chromium',
          viewport: { width: 1280, height: 720 },
        },
      ],
    },
  },
});
