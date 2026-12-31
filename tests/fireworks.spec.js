const {test, expect} = require('@playwright/test');

const litPixels = (page) => page.locator('#fx').evaluate((c) => {
  const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
  let n = 0;
  for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++;
  return n;
});

test('canvas fills the viewport and ignores pointer events', async ({page}) => {
  await page.goto('/');
  const r = await page.locator('#fx').evaluate((c) => ({
    pe: getComputedStyle(c).pointerEvents, w: c.clientWidth, h: c.clientHeight, iw: innerWidth, ih: innerHeight}));
  expect(r.pe).toBe('none');
  expect(r.w).toBe(r.iw);
  expect(r.h).toBe(r.ih);
});

test('fireworks paint pixels on load', async ({page}) => {
  await page.goto('/');
  await expect.poll(() => litPixels(page), {timeout: 6000}).toBeGreaterThan(50);
});

test('tapping the background launches a burst', async ({page}) => {
  await page.goto('/');
  // wait for the load fireworks to finish and clear
  await expect.poll(() => litPixels(page), {timeout: 20000}).toBe(0);
  await page.mouse.click(30, 30);
  await expect.poll(() => litPixels(page), {timeout: 3000}).toBeGreaterThan(20);
});

test('sparkle button launches fireworks', async ({page}) => {
  await page.goto('/');
  await expect.poll(() => litPixels(page), {timeout: 20000}).toBe(0);
  await page.locator('#celebrate').click();
  await expect.poll(() => litPixels(page), {timeout: 4000}).toBeGreaterThan(20);
});

test('canvas clears completely after the show (no stuck particles)', async ({page}) => {
  await page.goto('/');
  await page.mouse.click(40, 60);
  await expect.poll(() => litPixels(page), {timeout: 25000}).toBe(0);
});
