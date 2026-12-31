const {test, expect} = require('@playwright/test');

test('loads without console errors, page errors or failed requests', async ({page}) => {
  const problems = [];
  page.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`); });
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => problems.push(`requestfailed: ${r.url()}`));
  const bad = [];
  page.on('response', (r) => { if (r.status() >= 400 && !r.url().includes('favicon')) bad.push(`${r.status()} ${r.url()}`); });
  await page.goto('/');
  await page.waitForTimeout(1500);
  expect(problems).toEqual([]);
  expect(bad).toEqual([]);
});

test('has title, language and viewport meta', async ({page}) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/2027/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('meta[name=viewport]')).toHaveAttribute('content', /width=device-width/);
});

test('uses only relative asset paths (works under a /repo/ Pages subpath)', async ({page}) => {
  await page.goto('/');
  const refs = await page.$$eval('link[href], script[src]', (n) => n.map((e) => e.getAttribute('href') || e.getAttribute('src')));
  for (const r of refs.filter((x) => !x.startsWith('data:'))) {
    expect(r.startsWith('/')).toBe(false);
    expect(r).not.toMatch(/^https?:/);
  }
});
