// Builds the demos the docs page embeds (apps/docs, /vital-contract/demo/).
// Run from the package: pnpm run build:demo.
import { svelte } from '@sveltejs/vite-plugin-svelte';
import react from '@vitejs/plugin-react';
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import base from '../vitest.config';

export default defineConfig({
  root: __dirname,
  base: '/vital-contract/demo/',
  plugins: [react(), svelte()],
  resolve: base.resolve,
  optimizeDeps: base.optimizeDeps,
  build: {
    outDir: resolve(
      __dirname,
      '../../../apps/docs/public/vital-contract/demo',
    ),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        react: resolve(__dirname, 'react.html'),
        svelte: resolve(__dirname, 'svelte.html'),
        web: resolve(__dirname, 'web.html'),
        // The showcase landing page (apps/docs /zh-tw/showcase).
        ...Object.fromEntries(
          ['react', 'svelte', 'web'].map((runtime) => [
            `showcase-${runtime}`,
            resolve(__dirname, `showcase/${runtime}.html`),
          ]),
        ),
        'showcase-agent': resolve(__dirname, 'showcase/agent.html'),
        ...Object.fromEntries(
          ['settings', 'projects', 'dialogs'].map((scene) => [
            `showcase-${scene}-plain`,
            resolve(__dirname, `showcase/${scene}/plain.html`),
          ]),
        ),
        // The component pages: index.html and one page per component.
        ...Object.fromEntries(
          readdirSync(resolve(__dirname, 'components'))
            .filter((file) => file.endsWith('.html'))
            .map((file) => [
              `components-${file.slice(0, -'.html'.length)}`,
              resolve(__dirname, 'components', file),
            ]),
        ),
      },
    },
  },
});
