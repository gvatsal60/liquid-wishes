const {test, expect} = require('@playwright/test');

test('name is hidden without ?name', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('#name')).toBeHidden();
});

test('?name shows a personal line', async ({page}) => {
  await page.goto('/?name=Asha');
  await expect(page.locator('#name')).toBeVisible();
  await expect(page.locator('#name')).toContainText('Asha');
});

test('?name is not interpreted as HTML (XSS safe)', async ({page}) => {
  let dialog = false;
  page.on('dialog', async (d) => { dialog = true; await d.dismiss(); });
  await page.goto('/?name=' + encodeURIComponent('<img src=x onerror=alert(1)>'));
  await page.waitForTimeout(500);
  expect(dialog).toBe(false);
  await expect(page.locator('#name img')).toHaveCount(0);
  await expect(page.locator('#name')).toContainText('<img');
});

test('very long names are truncated', async ({page}) => {
  await page.goto('/?name=' + 'x'.repeat(500));
  const t = await page.locator('#name').innerText();
  expect(t.length).toBeLessThan(100);
});
