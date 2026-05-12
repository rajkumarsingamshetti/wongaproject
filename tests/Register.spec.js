import { expect, test } from '@playwright/test';
test('register flow - existing account message', async ({ page }) => {
    await page.goto('https://www.wonga.co.za/');
    await page.getByRole('button', { name: 'log in' }).click();
    await page.getByRole('link', { name: 'register' }).click();
    await page.getByRole('button', { name: 'okay' }).click();
    await page.getByPlaceholder('First name').fill('rajesh');
    await page.getByPlaceholder('Surname').fill('akula');
    await page.getByPlaceholder('ID number').fill('0101018433181');
    await page.getByRole('button', { name: 'continue' }).click();
    await page.getByPlaceholder('Email address').fill('rajesh.akula@example.com');
    await page.getByPlaceholder('cellphone number').fill('0836512105');
    await page.getByPlaceholder('Password').fill('Password@123');
    await page.getByRole('checkbox', { name: 'Click here to be included on' }).uncheck();
    //await page.getByRole('checkbox', { name: 'Click here to be included on' }).check();;
    await page.getByRole('button', { name: 'register' }).click();
   
    //await expect(page.getByText(/Looks like you already have an existing Wonga account. Please/)).toBeVisible();
});

