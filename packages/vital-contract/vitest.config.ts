import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: {
      '@fed/vital-contract/tokens.css': resolve(
        __dirname,
        'dist/tokens.css',
      ),
      '@fed/vital-contract/styles.css': resolve(
        __dirname,
        'src/styles/index.css',
      ),
      '@fed/vital-contract/styles': resolve(__dirname, 'src/styles'),
      '@fed/vital-contract/primitives': resolve(
        __dirname,
        'src/primitives/index.ts',
      ),
      '@fed/vital-contract/react': resolve(__dirname, 'src/react/index.ts'),
      '@fed/vital-contract/web': resolve(__dirname, 'src/web/index.ts'),
    },
  },
  optimizeDeps: {
    include: [
      '@ui-sdk/core',
      '@ui-sdk/react/button',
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
