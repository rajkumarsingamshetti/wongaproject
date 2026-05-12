const { expect } = require("playwright/test");

class LoginPage {
  constructor(page) {
    this.page = page;
    
    // Locators
    this.loginHeaderBtn = page.getByRole('button', { name: /log in/i });
    this.emailLoginTab = page.getByRole('button', { name: /email login/i });
    this.emailInput = page.getByPlaceholder(/email address OR ID number/i);
    this.passwordInput = page.getByPlaceholder(/password/i);
    this.submitBtn = page.locator('button[type="submit"]')
    this.welcomeHeading = page.getByRole('heading', { name: /hi/i });
  }

  async goto() {
    await this.page.goto('/');
  }

  async openLogin() {
    await this.loginHeaderBtn.click();
  }

  async switchToEmailLogin() {
    await this.emailLoginTab.click();
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitBtn.click();
  }

  async assertLoginSuccess() {
    await expect(this.page.getByRole('heading', { name: /Hi/i })).toBeVisible();
  }
  async fullLogin(email, password) {
    await this.goto();
    await this.openLogin();
    await this.switchToEmailLogin();
    await this.login(email, password);
  }
}

module.exports = { LoginPage };