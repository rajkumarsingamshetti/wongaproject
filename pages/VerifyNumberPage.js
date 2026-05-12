import { expect } from '@playwright/test';
export class VerifyNumberPage {
    constructor(page) {
        this.page = page;

        // locators
        this.heading = page.getByRole('heading', { name: /Verify your number/i });
        this.progressBar = page.getByRole('progressbar');
        this.phoneInput = page.locator('input[type="text"]');
        this.nextButton = page.getByRole('button', { name: /next/i });
    }


     async navigateToContactDetailsPage () {
    await this.page.goto('https://www.wonga.co.za/apply-new/contact-details');
  }

    async verifyPageLoaded() {
        await expect(this.heading).toBeVisible();
    }

    async getPhoneNumber() {
        const number = await this.phoneInput.inputValue();
        console.log(number);
        return number;
    }

    async clickNext() {
        await this.nextButton.click();
    }

    async fullflow() {
        await this.navigateToContactDetailsPage();
        await this.verifyPageLoaded();
        await this.getPhoneNumber();
        await this.clickNext();
    }
}







// pages/homepage.js
const { expect } = require('@playwright/test');
class HomePage {
  constructor(page) {
    this.page = page;

    // LOCATORS
    this.amountInput = page.locator('#amount-input');
    this.amountIncreaseBtn = page.locator('#amount-increase-btn');
    this.amountDecreaseBtn = page.locator('#amount-decrease-btn');
    this.termInput = page.locator('#term-input');
    this.termIncreaseBtn = page.locator('#term-increase-btn');
    this.termDecreaseBtn = page.locator('#term-decrease-btn');
    this.calendar = page.locator('#regular-salary-date-container');
    this.termTypeToggle = page.locator('._slider-heading-period-type_c0gg2_133');  
    this.applyButton = page.getByRole('button', { name: 'Apply Now' });
  }

  async goto() {
    await this.page.goto('https://www.wonga.co.za/');
  }

  async getAmount() {
  await this.amountInput.inputValue();
  }

  async setRandomAmount() {
    await this.amountDecreaseBtn.click({ clickCount: 20 });
    const steps = Math.floor(Math.random() * 11);
    await this.amountIncreaseBtn.click({ clickCount: steps });
    return this.getAmount(); // cleaner
  }

  async selectRandomLoanTerm() {
    let randomnum = Math.floor(Math.random() * 20 ) + 1;
    await this.termDecreaseBtn.click({ clickCount:randomnum });

    if (Math.random() > 0.5) { 
      // Days
      await this.termIncreaseBtn.click({
        clickCount: Math.floor(Math.random() * 15) + 1,
      });
    }
    // Months
    while (!(await this.calendar.isVisible())) {
      await this.termIncreaseBtn.click();
    }
     const term = await this.termInput.inputValue();
  const type = await this.termTypeToggle.textContent();

  console.log(`Selected loan term: ${term} ${type.trim()}`);
    await this.selectRandomDate();
}
  async selectRandomDate() {
    await this.calendar.waitFor({ state: 'visible' });
    const days = this.calendar.getByText(/^\d+$/);
    const count = await days.count();
    const randomIndex = Math.floor(Math.random() * count);
    await days.nth(randomIndex).click();
    await this.calendar.waitFor({ state: 'hidden' }); // ✅ good practice
  }

  async fullFlow() {
    await this.setRandomAmount();
    await this.selectRandomLoanTerm();
    await this.clickApply();

  }
  
  async clickApply() {
    await this.applyButton.click();
  }
}

module.exports = { HomePage };