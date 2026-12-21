// Run with node --test apps/docs/scripts/check-interactions.mjs against the
// dev server, or set DOCS_URL to a locally served static export.
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright';

const site = process.env.DOCS_URL ?? 'http://localhost:3017';
let browser;
before(async () => {
  browser = await chromium.launch();
});
after(async () => browser?.close());

async function openPage(t, options = {}) {
  const page = await browser.newPage(options);
  t.after(() => page.close());
  // A cold Next.js dev route may compile on its first visit.
  page.setDefaultNavigationTimeout(90000);
  page.setDefaultTimeout(10000);
  return page;
}

for (const prefix of ['', '/zh-tw']) {
  const docs = site + prefix + '/docs';
  const locale = prefix ? 'zh-tw' : 'en';

  test(locale + ' navigation and search', async (t) => {
    const page = await openPage(t);
    await page.goto(docs + '/changelog');
    const sidebar = page.locator('#nd-sidebar');
    await sidebar.locator('[aria-current="page"]').waitFor();
    assert.equal(await page.locator('a[rel=next]').count(), 0);
    assert.equal(await page.locator('a[rel=prev]').count(), 1);
    assert.equal(
      await sidebar.locator('a[href="/llms.txt"]').count(),
      1,
    );

    await page.goto(docs + '/components/button');
    const current = sidebar.locator('a[aria-current="page"]');
    await current.waitFor();
    const toggle = sidebar
      .locator('a')
      .filter({ hasText: prefix ? /^元件$/ : /^Components$/ })
      .locator('svg[data-icon]');
    await toggle.click();
    await current.waitFor({ state: 'detached' });
    await toggle.click();
    await current.waitFor();
    assert.equal(await current.innerText(), 'Button');

    await page.keyboard.press('Control+k');
    const input = page.locator('input[role=combobox]');
    const selected = page.locator(
      '[role=option][aria-selected=true]',
    );
    await input.fill('button');
    await selected.filter({ hasText: /Button$/ }).waitFor();
    // Pause debounce deterministically while Enter is pressed.
    const now = new Date('2026-01-01T12:00:00Z');
    await page.clock.install({ time: now });
    await page.clock.pauseAt(new Date(now.getTime() + 1000));
    await input.fill('tabs');
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('[role=option]').count(), 0);
    assert.ok(await input.isVisible());
    await page.clock.resume();
    await selected.filter({ hasText: /Tabs$/ }).waitFor();
    await page.keyboard.press('Enter');
    await page.waitForURL(/\/components\/tabs\/?$/);
  });

  test(locale + ' retry a failed search index', async (t) => {
    const page = await openPage(t);
    let requests = 0;
    await page.route('**/api/search*', (route) => {
      requests++;
      return requests === 1
        ? route.fulfill({ status: 503 })
        : route.continue();
    });
    await page.goto(docs + '/components/button');
    await page.locator('#nd-sidebar [aria-current=page]').waitFor();
    await page.keyboard.press('Control+k');
    const input = page.locator('.docs-search-dialog input');
    await input.fill('tabs');
    const error = page.locator('.docs-search-dialog [role=alert]');
    await error.waitFor();
    assert.equal(
      await page.locator('.docs-search [role=option]').count(),
      0,
    );
    await page
      .getByRole('button', { name: prefix ? '重試' : 'Retry' })
      .press('Enter');
    await page
      .locator('.docs-search [aria-selected=true]')
      .filter({ hasText: /Tabs$/ })
      .waitFor();
    assert.equal(await error.count(), 0);
    assert.equal(await input.inputValue(), 'tabs');
    assert.ok(
      await input.evaluate((el) => el === document.activeElement),
    );
    await input.fill('button');
    await page
      .locator('.docs-search [aria-selected=true]')
      .filter({ hasText: /Button$/ })
      .waitFor();
    assert.equal(requests, 2);
  });

  test(locale + ' command selection and clipboard', async (t) => {
    const page = await openPage(t, {
      permissions: ['clipboard-read', 'clipboard-write'],
    });
    await page.goto(docs + '/getting-started/installation');
    await page.locator('#nd-sidebar [aria-current=page]').waitFor();
    const commands = page.locator('.docs-command');
    const count = await commands.count();
    assert.ok(count > 1);
    await commands
      .first()
      .getByRole('tab', { name: 'npm', exact: true })
      .click();
    const selected = commands.locator(
      '[role=tab][aria-selected=true]',
    );
    assert.deepEqual(
      await selected.allTextContents(),
      Array(count).fill('npm'),
    );
    async function copy(button) {
      await button.click();
      await button
        .and(page.locator('[data-copy-state=copied]'))
        .waitFor();
      return page.evaluate(() => navigator.clipboard.readText());
    }
    const last = commands.last();
    assert.equal(
      await copy(last.locator('[data-copy-state]')),
      await last.locator('pre code').textContent(),
    );
    await page.reload();
    await selected.filter({ hasText: /^npm$/ }).last().waitFor();
    assert.deepEqual(
      await selected.allTextContents(),
      Array(count).fill('npm'),
    );
    await page.goto(docs + '/components/button');
    await page.locator('#nd-sidebar [aria-current=page]').waitFor();
    const actions = page.locator('.title-actions [data-copy-state]');
    const markdown = await page.request.get(
      docs + '/components/button.md',
    );
    assert.ok(markdown.ok());
    assert.equal(
      (await copy(actions.first())).trim(),
      (await markdown.text()).trim(),
    );
    assert.equal(
      await copy(actions.last()),
      'https://vittal.design/r/button.json',
    );
  });

  test(locale + ' mobile navigation and API labels', async (t) => {
    const page = await openPage(t, {
      viewport: { width: 390, height: 844 },
    });
    await page.goto(docs + '/components/tabs');
    const menu = page.locator(
      '#nd-subnav button[aria-expanded=false]:not([data-search])',
    );
    await menu.click();
    await page
      .locator('#nd-sidebar-mobile [aria-current=page]')
      .waitFor();
    await page.locator('#nd-sidebar-mobile :focus').waitFor();
    await page.keyboard.press('Escape');
    await page.locator('#nd-subnav button:focus').waitFor();
    assert.equal(
      await page.locator('#nd-page').evaluate((el) => el.inert),
      false,
    );
    const toc = page.locator('#nd-tocnav button').first();
    await toc.click();
    await page.locator('#nd-tocnav a[href^="#"]').first().click();
    await page
      .locator('#nd-tocnav button[aria-expanded=false]')
      .waitFor();

    for (const slug of ['tabs', 'toast', 'button']) {
      if (slug !== 'tabs')
        await page.goto(docs + '/components/' + slug);
      const labels = await page
        .locator('table:has(th[data-api-column])')
        .evaluateAll((tables) =>
          tables.flatMap((table) => {
            if (!(table instanceof HTMLTableElement))
              throw new Error('Expected API table');
            return Array.from(table.tBodies[0].rows[0].cells)
              .filter(
                (cell) =>
                  cell.cellIndex > 0 &&
                  cell.dataset.apiColumn !== 'description',
              )
              .map((cell) => [
                table.tHead.rows[0].cells[cell.cellIndex].textContent,
                getComputedStyle(cell, '::before').content,
              ]);
          }),
        );
      assert.ok(labels.length > 0, slug);
      for (const [header, label] of labels)
        assert.equal(label, JSON.stringify(header) + ' / ""', slug);
      if (slug === 'button') {
        const type = page
          .locator('tbody td[data-api-column=type]')
          .first();
        const value = await type.textContent();
        assert.ok(
          (await type.ariaSnapshot()).startsWith(`- cell "${value}"`),
        );
      }
    }
  });

  test(
    locale + ' typography hydration and mobile tables',
    async (t) => {
      const page = await openPage(t, {
        viewport: { width: 390, height: 844 },
      });
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.addInitScript(() =>
        localStorage.setItem('theme', 'dark'),
      );
      await page.goto(docs + '/design-tokens/typography');
      const npm = page
        .locator('.docs-command')
        .first()
        .getByRole('tab', { name: 'npm', exact: true });
      await npm.click();
      await npm.and(page.locator('[aria-selected=true]')).waitFor();
      const sample = page
        .locator('.docs-reading .not-prose:has(.text-h1)')
        .first();
      assert.equal(
        await sample.evaluate((el) =>
          el.classList.contains('bg-background'),
        ),
        true,
      );
      const reference = page.locator('table[data-reference]').first();
      const label = await reference
        .locator('th')
        .nth(1)
        .textContent();
      assert.ok(label);
      assert.equal(
        await reference
          .locator('tbody td')
          .nth(1)
          .getAttribute('data-column-label'),
        label,
      );
      await page.goto(docs + '/getting-started/migration-guide');
      const item = page
        .locator('.docs-mapping tbody td:nth-child(2)')
        .first();
      assert.equal(
        await item.evaluate((el) => {
          if (!(el instanceof HTMLTableCellElement))
            throw new Error('Expected a registry item cell');
          return getComputedStyle(el, '::before').content;
        }),
        '"v1" / ""',
      );
      assert.match(
        await item.ariaSnapshot(),
        /^- cell "@vital-design\/avatar"/,
      );
      const toggle = page.locator('.docs-mapping button').first();
      const row = page.locator('.docs-mapping tr[hidden]').first();
      assert.equal(
        await row.getAttribute('id'),
        await toggle.getAttribute('aria-controls'),
      );
      await toggle.press('Enter');
      const detail = page
        .locator('.docs-mapping td[colspan]')
        .first();
      await detail.waitFor();
      assert.match(
        await detail.innerText(),
        /src-v2\/components\/avatar/,
      );
      await toggle.press('Space');
      await detail.waitFor({ state: 'hidden' });
      assert.deepEqual(errors, []);
    },
  );

  test(
    locale + ' narrow copy controls and highlighted code',
    async (t) => {
      const page = await openPage(t, {
        viewport: { width: 320, height: 844 },
        permissions: ['clipboard-read', 'clipboard-write'],
      });
      await page.goto(docs + '/components/button');
      await page.evaluate(() => document.fonts.ready);
      const positions = await page
        .locator('.title-actions button')
        .evaluateAll((buttons) =>
          buttons.map((button) => button.offsetTop),
        );
      assert.equal(positions.length, 2);
      assert.equal(positions[0], positions[1]);
      const figure = page
        .locator('figure.docs-code:has(.highlighted)')
        .first();
      await figure.locator('button[data-copy-state]').click();
      await figure.locator('[data-copy-state=copied]').waitFor();
      const code = await page.evaluate(() =>
        navigator.clipboard.readText(),
      );
      assert.match(code, /contentClassName/);
      assert.doesNotMatch(code, /\[!code highlight/);
      const markdown = await page.request.get(
        docs + '/components/button.md',
      );
      assert.ok(markdown.ok());
      assert.doesNotMatch(await markdown.text(), /\[!code highlight/);
    },
  );
}
