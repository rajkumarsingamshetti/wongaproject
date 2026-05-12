import { test, expect } from '@playwright/test';
const TARGET = 1400;
test('move slider to 1400', async ({ page }) => {
    await page.goto('https://www.wonga.co.za/');

    const handle = page.locator('#amount-range-handle-btn').first();
    await handle.waitFor({ state: 'visible' });

    // Reset to min
    await handle.click();
    await page.keyboard.press('Home');

    const amountInput = page.locator('#amount-input');
    let current = Number(await amountInput.inputValue());

    // Move to 1850
    while (current !== TARGET) {
        await page.keyboard.press(current < TARGET ? 'ArrowRight' : 'ArrowLeft');
        current = Number(await amountInput.inputValue());
    }

    await expect(amountInput).toHaveValue('' + TARGET  );
    //console.log('Reached target value:', current);
});