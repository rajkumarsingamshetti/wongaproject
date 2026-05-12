// pages/homepage.js
class HomePage {
  constructor(page) {
    this.page = page;

    // LOCATORS
    this.amountInput = page.locator('#amount-input');
    this.termInput = page.locator('#term-input');
    this.amountIncreaseBtn = page.locator('#amount-increase-btn');
    this.amountDecreaseBtn = page.locator('#amount-decrease-btn');
    this.termIncreaseBtn = page.locator('#term-increase-btn');
    this.termDecreaseBtn = page.locator('#term-decrease-btn');
    this.calendar = page.locator('#regular-salary-date-container');

    // Assuming is useful to have this locator for logging selected term type
    this.termTypeToggle = page.locator('._slider-heading-period-type_c0gg2_133');
    this.applyButton = page.getByRole('button', { name: 'Apply Now' });
  }

  async goto() {
    await this.page.goto('https://www.wonga.co.za/');
  }

  async setRandomAmount() {
    await this.amountDecreaseBtn.click({ clickCount: 20 });
    const steps = Math.floor(Math.random() * 11);
    await this.amountIncreaseBtn.click({ clickCount: steps });
  }

  async selectRandomLoanTerm() {
    const randomdecrease = Math.floor(Math.random() * 15) + 1;
    await this.termDecreaseBtn.click({ clickCount: randomdecrease });
    const randomIncrease = Math.floor(Math.random() * 20) + 1;
    await this.termIncreaseBtn.click({ clickCount: randomIncrease });
// Handle calendar if it appears
    
  }

// good practice to separate calendar handling into its own method
  async selectRandomDate() {
    await this.calendar.waitFor({ state: 'visible' });
    const days = this.calendar.getByText(/^\d+$/);
    const count = await days.count();
    const randomIndex = Math.floor(Math.random() * count);
    await days.nth(randomIndex).click();
    await this.calendar.waitFor({ state: 'hidden' }); // ✅ good practice
  }

   async clickApply() {
    if (await this.calendar.isVisible()) {
      await this.selectRandomDate();
    }
 await this.applyButton.waitFor({ state: 'visible',timeout: 30000});
  //await expect(this.applyButton).toBeEnabled({timeout: 30000});
  await this.applyButton.scrollIntoViewIfNeeded();
  await this.applyButton.click();
}

  // This method combines the full flow of setting amount, selecting term, and clicking apply
  async fullFlow() {
    await this.setRandomAmount();
    await this.selectRandomLoanTerm();
    const term = await this.termInput.inputValue();
    const type = await this.termTypeToggle.textContent();
    console.log(`Selected loan term: ${term} ${type.trim()}`);
     await this.clickApply();
    
  }

};
module.exports = { HomePage };
