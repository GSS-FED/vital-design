import { defineConfig } from 'vitest/config';

// Checks that need a server-like environment, such as checkServer: a browser
// won't let it hide `window` and `document`. Kept out of vitest.config.ts
// because declaring a second project there changes how the browser tests
// lay out popups.
export default defineConfig({
  test: {
    include: ['test/**/*.node.test.ts'],
    environment: 'node',
  },
});
