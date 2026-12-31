const {test, expect} = require('@playwright/test');

const sizes = [[320, 568], [375, 667], [412, 915], [768, 1024], [1440, 900]];
for (const [w, h] of sizes) {
  test(`no horizontal overflow and card fits at ${w}x${h}`, async ({page}) => {
    await page.setViewportSize({width: w, height: h});
    await page.goto('/');
    await expect(page.locator('#quote')).not.toHaveText(/^\s*$/);
    const m = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
      card: document.getElementById('card').getBoundingClientRect().toJSON()}));
    expect(m.sw).toBeLessThanOrEqual(m.cw);
    expect(m.card.left).toBeGreaterThanOrEqual(0);
    expect(m.card.right).toBeLessThanOrEqual(m.cw);
  });
}

test('all controls are reachable on a small phone (scrollable)', async ({page}) => {
  await page.setViewportSize({width: 320, height: 568});
  await page.goto('/');
  for (const id of ['prev', 'next', 'celebrate', 'share']) {
    await page.locator('#' + id).scrollIntoViewIfNeeded();
    await expect(page.locator('#' + id)).toBeInViewport();
  }
});

test('tap targets are at least 40px', async ({page}) => {
  await page.goto('/');
  for (const id of ['prev', 'next', 'celebrate', 'share']) {
    const b = await page.locator('#' + id).boundingBox();
    expect(b.width).toBeGreaterThanOrEqual(40);
    expect(b.height).toBeGreaterThanOrEqual(40);
  }
});
