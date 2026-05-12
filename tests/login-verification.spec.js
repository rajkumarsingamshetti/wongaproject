const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { user } = require('../test-data/userdata');

test('Verify successful login functionality', async ({ page }) => {
  // Initialize LoginPage object
  const loginPage = new LoginPage(page);

  // Step 1: Navigate to login page
  await loginPage.goto();

  // Step 2: Open login modal
  await loginPage.openLogin();

  // Step 3: Switch to email login tab
  await loginPage.switchToEmailLogin();

  // Step 4: Enter valid username (email)
  await loginPage.emailInput.fill(user.email);

  // Step 5: Enter valid password
  await loginPage.passwordInput.fill(user.password);

  // Step 6: Click login button
  await loginPage.submitBtn.click();

  // Step 7: Verify dashboard is visible (welcome heading)
  await expect(loginPage.welcomeHeading).toBeVisible();
});
