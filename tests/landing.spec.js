const {test, expect} = require('@playwright/test');

test.beforeEach(async ({page}) => { await page.goto('/'); });

test('shows the 2027 heading with all four digits', async ({page}) => {
  const h1 = page.getByRole('heading', {level: 1, name: '2027'});
  await expect(h1).toBeVisible();
  await expect(h1.locator('span')).toHaveText(['2', '0', '2', '7']);
});

test('digits animate in to full opacity', async ({page}) => {
  await expect.poll(async () => page.locator('.year span').last().evaluate((e) => getComputedStyle(e).opacity)).toBe('1');
});

test('greeting pill and glass card are visible', async ({page}) => {
  await expect(page.getByText('Happy New Year', {exact: true})).toBeVisible();
  await expect(page.locator('#card')).toBeVisible();
});

test('glass card applies backdrop blur and liquid filter', async ({page}) => {
  const s = await page.locator('#card .liquid').evaluate((e) => {
    const c = getComputedStyle(e);
    return {bf: c.backdropFilter || c.webkitBackdropFilter, f: c.filter};
  });
  expect(s.bf).toContain('blur');
  expect(s.f).toContain('url(');
});

test('liquid SVG filter exists', async ({page}) => {
  await expect(page.locator('filter#liquid feDisplacementMap')).toHaveCount(1);
});
