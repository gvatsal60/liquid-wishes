const {test, expect} = require('@playwright/test');

const text = (page) => page.locator('#quote').innerText();

test.beforeEach(async ({page}) => {
  await page.goto('/');
  await expect.poll(() => text(page)).not.toMatch(/^\s*$/);
});

test('shows a quote with an author', async ({page}) => {
  expect((await text(page)).length).toBeGreaterThan(10);
  expect((await page.locator('#author').innerText()).length).toBeGreaterThan(1);
});

test('renders one dot per quote and exactly one is active', async ({page}) => {
  const n = await page.locator('#dots i').count();
  expect(n).toBeGreaterThanOrEqual(5);
  await expect(page.locator('#dots i.on')).toHaveCount(1);
});

test('next and prev change the quote and cycle back', async ({page}) => {
  const first = await text(page);
  await page.locator('#next').click();
  await expect.poll(() => text(page)).not.toBe(first);
  await page.locator('#prev').click();
  await expect.poll(() => text(page)).toBe(first);
});

test('next wraps around after visiting every quote', async ({page}) => {
  const n = await page.locator('#dots i').count();
  const first = await text(page);
  for (let i = 0; i < n; i++) {
    const before = await text(page);
    await page.locator('#next').click();
    await expect.poll(() => text(page)).not.toBe(before);
  }
  expect(await text(page)).toBe(first);
});

test('prev wraps from first to last', async ({page}) => {
  const n = await page.locator('#dots i').count();
  for (let i = 0; i < n; i++) {
    const before = await text(page);
    await page.locator('#prev').click();
    await expect.poll(() => text(page)).not.toBe(before);
  }
  await expect(page.locator('#dots i.on')).toHaveCount(1);
});

test('rotates automatically', async ({page}) => {
  const first = await text(page);
  await expect.poll(() => text(page), {timeout: 12000}).not.toBe(first);
});

test('quotes with a leading character set are not empty after rapid clicks', async ({page}) => {
  for (let i = 0; i < 8; i++) await page.locator('#next').click({delay: 10});
  await expect.poll(() => text(page)).not.toMatch(/^\s*$/);
  await expect(page.locator('#dots i.on')).toHaveCount(1);
});
