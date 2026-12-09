import { expect, test } from '@playwright/test';

const STAGES = ['Code', 'Build', 'Scan', 'Deploy', 'Run', 'Monitoring'];

test('loads cleanly, serves CV, makes no third-party requests', async ({ page }) => {
  const problems: string[] = [];
  const origins = new Set<string>();
  page.on('console', (m) => m.type() === 'error' && problems.push(`console: ${m.text()}`));
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => problems.push(`failed: ${r.url()}`));
  page.on('request', (r) => {
    const u = new URL(r.url());
    if (u.protocol.startsWith('http')) origins.add(u.origin);
  });

  await page.goto('/');
  await expect(page.locator('h1')).toContainText('Hieu Le');

  const href = await page.locator('a[href$="Hieu_Le_CV.pdf"]').first().getAttribute('href');
  expect(href).toMatch(/Hieu_Le_CV\.pdf$/);
  const res = await page.request.get(new URL(href!, page.url()).toString());
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('pdf');

  await page.waitForLoadState('networkidle');
  expect(problems).toEqual([]);
  expect([...origins]).toEqual(['http://localhost:4173']);
});

test.describe('JavaScript disabled', () => {
  test.use({ javaScriptEnabled: false });
  test('static header and CV link are present', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Hieu Le');
    await expect(page.locator('a[href$="Hieu_Le_CV.pdf"]').first()).toBeVisible();
  });
});

test('reduced motion keeps #pipeline compact', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const vh = page.viewportSize()!.height;
  const h = await page.locator('#pipeline').evaluate((el) => el.getBoundingClientRect().height);
  expect(h).toBeLessThanOrEqual(vh * 3); // static list carries achieved/helps/benefit per stage; still far below the 600vh pin
});

test('WebGL unavailable: all stages shown, html.no-gl', async ({ page }) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/(^|\s)no-gl(\s|$)/);
  // Static fallback renders each stage as "STAGE n/6 · <label>" in #pipeline .stage-list.
  // Direct children only: each stage also nests its tool chips as <li>.
  const items = page.locator('#pipeline .stage-list > li');
  await expect(items).toHaveCount(STAGES.length);
  for (const [i, name] of STAGES.entries()) {
    await expect(items.nth(i)).toBeVisible();
    await expect(items.nth(i)).toContainText(name);
  }
});
