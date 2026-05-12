import { test } from '@playwright/test';

test('get slider values (simple)', async ({ page }) => {
  await page.goto('https://www.wonga.co.za/');

  const slider = page.getByRole('slider', { name: 'amount slider' });

await slider.press('Home'); // ✅ reset to min

  const values = new Set();

  for (let i = 0; i < 12; i++) {
    const value = await slider.getAttribute('aria-valuenow');
    values.add(Number(value));

    await page.keyboard.press('ArrowRight');
  }

  console.log([...values]);
});