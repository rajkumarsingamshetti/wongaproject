const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { HomePage } = require('../pages/HomePage');
const { user } = require('../test-data/userdata');

test('Loan slider - select random amount and term then apply', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const homePage = new HomePage(page);

  // Login with valid credentials
  await loginPage.fullLogin(user.email, user.password);

  // Select random amount, random term, and click apply
  await homePage.fullFlow();
  // Verify next page loaded
  await expect(page).not.toHaveURL(/wonga\.co\.za\/$/);
});
