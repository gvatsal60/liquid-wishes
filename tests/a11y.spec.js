const {test, expect} = require('@playwright/test');

test('buttons have accessible names', async ({page}) => {
  await page.goto('/');
  await expect(page.getByRole('button', {name: 'Previous quote'})).toBeVisible();
  await expect(page.getByRole('button', {name: 'Next quote'})).toBeVisible();
  await expect(page.getByRole('button', {name: /sparkle/i})).toBeVisible();
  await expect(page.getByRole('button', {name: 'Share'})).toBeVisible();
});

test('decorative layers are hidden from assistive tech', async ({page}) => {
  await page.goto('/');
  for (const sel of ['.bg', '#fx', '.defs']) await expect(page.locator(sel)).toHaveAttribute('aria-hidden', 'true');
});

test('keyboard users can reach and activate controls', async ({page}) => {
  await page.goto('/');
  const first = await page.locator('#quote').innerText();
  await page.locator('#next').focus();
  await page.keyboard.press('Enter');
  await expect.poll(() => page.locator('#quote').innerText()).not.toBe(first);
});

test('quote region is a polite live region', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('#card')).toHaveAttribute('aria-live', 'polite');
});

test('reduced motion: digits visible immediately, no card filter', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.goto('/');
  const s = await page.evaluate(() => ({
    op: getComputedStyle(document.querySelector('.year span')).opacity,
    f: getComputedStyle(document.querySelector('#card .liquid')).filter}));
  expect(s.op).toBe('1');
  expect(s.f).toBe('none');
});

test('reduced motion: sparkle does not paint fireworks', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.goto('/');
  await page.locator('#celebrate').click();
  await page.waitForTimeout(500);
  const n = await page.locator('#fx').evaluate((c) => {
    const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
    let k = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) k++;
    return k;
  });
  expect(n).toBe(0);
});
