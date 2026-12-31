const {test, expect} = require('@playwright/test');

test('share falls back to copying the link', async ({page, context}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.addInitScript(() => { Object.defineProperty(navigator, 'share', {value: undefined, configurable: true}); });
  await page.goto('/');
  await page.locator('#share').click();
  await expect(page.locator('#share')).toContainText('copied');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(page.url());
});

test('share uses the Web Share API when available', async ({page}) => {
  await page.addInitScript(() => {
    window.__shared = null;
    navigator.share = async (d) => { window.__shared = d; };
  });
  await page.goto('/');
  await page.locator('#share').click();
  const d = await page.evaluate(() => window.__shared);
  expect(d.title).toMatch(/2027/);
  expect(d.url).toContain('http');
});

test('cancelled share does not throw', async ({page}) => {
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  await page.addInitScript(() => { navigator.share = async () => { throw new DOMException('x', 'AbortError'); }; });
  await page.goto('/');
  await page.locator('#share').click();
  await page.waitForTimeout(300);
  expect(errs).toEqual([]);
});
