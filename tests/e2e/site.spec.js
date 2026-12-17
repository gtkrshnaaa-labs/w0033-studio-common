const fs = require('node:fs');
const path = require('node:path');
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const ROOT = path.resolve(__dirname, '../..');
const CASES = ['marrow-and-rind', 'halden-bikes', 'tender-finch', 'fold-and-field', 'cinder-press', 'loomwell'];

async function imagesLoaded(page) {
  await page.evaluate(() => { document.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; }); });
  await expect.poll(() => page.$$eval('img', (imgs) => imgs.every((i) => i.complete && i.naturalWidth > 0)), { timeout: 7000 }).toBe(true);
}

test('home renders editorial hero, work index, capabilities, and images', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toContainText('Brands with a');
  await expect(page.locator('.work-row')).toHaveCount(6);
  await expect(page.locator('.cap-list li')).toHaveCount(4);
  await expect(page.locator('.sc-quote blockquote')).toBeVisible();
  await expect(page.locator('.client-grid li')).toHaveCount(12);
  await imagesLoaded(page);
  expect(errors).toEqual([]);
});

test('work index filters by discipline with live count', async ({ page }) => {
  await page.goto('/pages/work.html');
  await expect(page.locator('.case-card')).toHaveCount(6);
  await page.locator('[data-discipline="Packaging"]').click();
  await expect(page.locator('.case-card:not([hidden])')).toHaveCount(4);
  await expect(page.locator('#case-count')).toHaveText('Showing 4 of 6 cases');
  await expect(page.locator('[data-discipline="Packaging"]')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('[data-discipline="Digital"]').click();
  await expect(page.locator('.case-card:not([hidden])')).toHaveCount(3);
  await page.locator('[data-discipline="All"]').click();
  await expect(page.locator('.case-card:not([hidden])')).toHaveCount(6);
});

test('case detail page renders narrative, metrics, and next case link', async ({ page }) => {
  await page.goto('/pages/work/marrow-and-rind.html');
  await expect(page.locator('h1')).toHaveText('Marrow & Rind');
  await expect(page.locator('.case-narrative section')).toHaveCount(3);
  await expect(page.locator('.case-quote')).toBeVisible();
  await expect(page.locator('.metric-stack div')).toHaveCount(3);
  await expect(page.locator('.case-next a').first()).toHaveAttribute('href', 'pages/work/halden-bikes.html');
  await imagesLoaded(page);
});

test('brief builder updates live summary as choices change', async ({ page }) => {
  await page.goto('/pages/brief.html');
  await expect(page.locator('#summary-project')).toHaveText('New brand');
  await expect(page.locator('#summary-budget')).toHaveText('$25k');
  await page.locator('input[name="project-type"][value="Rebrand"]').check();
  await page.locator('input[name="services"][value="Identity"]').check();
  await page.locator('input[name="services"][value="Packaging"]').check();
  await page.locator('#budget').fill('45');
  await page.locator('#timeline').selectOption('12-16 weeks');
  await expect(page.locator('#summary-project')).toHaveText('Rebrand');
  await expect(page.locator('#summary-services')).toHaveText('Identity, Packaging');
  await expect(page.locator('#summary-budget')).toHaveText('$45k');
  await expect(page.locator('#budget-output')).toHaveText('$45k');
  await expect(page.locator('#summary-timeline')).toContainText('12-16 weeks');
});

test('brief builder validates contact and services before confirming', async ({ page }) => {
  await page.goto('/pages/brief.html');
  await page.locator('.brief-summary button[type="submit"]').click();
  await expect(page.locator('#brief-result')).toBeHidden();
  await expect(page.locator('#brief-status')).toContainText('name and a valid email');
  await page.locator('#brief-name').fill('Rosa Klein');
  await page.locator('#brief-email').fill('rosa@haldenbikes.test');
  await page.locator('#brief-company').fill('Halden Bikes');
  await page.locator('.brief-summary button[type="submit"]').click();
  await expect(page.locator('#brief-result')).toBeHidden();
  await expect(page.locator('#brief-status')).toContainText('at least one service');
  await page.locator('input[name="services"][value="Strategy"]').check();
  await page.locator('#budget').fill('40');
  await page.locator('.brief-summary button[type="submit"]').click();
  await expect(page.locator('#brief-result')).toBeVisible();
  await expect(page.locator('#brief-result')).toContainText('Rosa Klein');
  await expect(page.locator('#brief-result')).toContainText('$40k');
  await expect(page.locator('#brief-result')).toContainText('SC-2026-');
});

test('brief confirmation persists after reload', async ({ page }) => {
  await page.goto('/pages/brief.html');
  await page.locator('#brief-name').fill('Ivo Sand');
  await page.locator('#brief-email').fill('ivo@cinderpress.test');
  await page.locator('input[name="services"][value="Digital"]').check();
  await page.locator('.brief-summary button[type="submit"]').click();
  await expect(page.locator('#brief-result')).toBeVisible();
  await page.reload();
  await expect(page.locator('#brief-result')).toBeVisible();
  await expect(page.locator('#brief-result')).toContainText('Ivo Sand');
  await expect(page.locator('#brief-result')).toContainText('Digital');
});

test('services page lists five capability rows and four process steps', async ({ page }) => {
  await page.goto('/pages/services.html');
  await expect(page.locator('.cap-row')).toHaveCount(5);
  await expect(page.locator('.process-grid li')).toHaveCount(4);
  await expect(page.locator('.cap-row h2').first()).toContainText('Strategy');
});

test('studio page renders team, facts, and awards', async ({ page }) => {
  await page.goto('/pages/studio.html');
  await expect(page.locator('.team-card')).toHaveCount(6);
  await expect(page.locator('.ledger-col dl div')).toHaveCount(6);
  await expect(page.locator('.award-list li')).toHaveCount(5);
});

test('all routes render and internal links resolve', async ({ page }) => {
  const routes = ['index.html', 'pages/work.html', 'pages/services.html', 'pages/studio.html', 'pages/brief.html', ...CASES.map((slug) => `pages/work/${slug}.html`)];
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const route of routes) {
    await page.goto('/' + (route === 'index.html' ? '' : route));
    await expect(page.locator('h1')).toHaveCount(1);
    expect(await page.title()).not.toBe('');
    await expect(page.locator('.site-footer a[href="https://github.com/gtkrshnaaa"]')).toBeVisible();
    const links = await page.$$eval('a[href]', (nodes) => nodes.map((n) => ({ raw: n.getAttribute('href'), absolute: n.href })));
    for (const link of links) {
      if (!link.raw || link.raw.startsWith('#') || link.raw.startsWith('mailto:')) continue;
      const resolved = new URL(link.absolute);
      if (resolved.origin !== new URL(page.url()).origin) continue;
      const local = path.join(ROOT, decodeURIComponent(resolved.pathname));
      expect(fs.existsSync(local), `broken link ${link.raw} on ${route}`).toBe(true);
    }
  }
  expect(errors).toEqual([]);
});

test('responsive layouts avoid overflow and axe checks pass', async ({ page }) => {
  test.setTimeout(60000);
  for (const viewport of [{ width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1280, height: 900 }]) {
    await page.setViewportSize(viewport);
    for (const route of ['/', '/pages/work.html', '/pages/work/marrow-and-rind.html', '/pages/brief.html']) {
      await page.goto(route);
      await imagesLoaded(page);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `overflow on ${route} at ${viewport.width}px`).toBeLessThanOrEqual(1);
    }
  }
  const routes = ['/', '/pages/work.html', '/pages/work/marrow-and-rind.html', '/pages/services.html', '/pages/studio.html', '/pages/brief.html'];
  for (const route of routes) {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
    expect(results.violations, `axe violations on ${route}: ${JSON.stringify(results.violations.map((v) => v.id))}`).toEqual([]);
  }
  await page.goto('/pages/brief.html');
  await page.locator('input[name="project-type"][value="Rebrand"]').check();
  await page.locator('#brief-name').fill('Rosa Klein');
  await page.locator('#brief-email').fill('rosa@haldenbikes.test');
  await page.locator('input[name="services"][value="Identity"]').check();
  await page.locator('.brief-summary button[type="submit"]').click();
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
  expect(results.violations, `axe brief result: ${JSON.stringify(results.violations.map((v) => v.id))}`).toEqual([]);
});
