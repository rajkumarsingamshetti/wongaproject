import { expect } from '@playwright/test';

export class AddressPage {
  constructor(page) {
    this.page = page;

    this.changeAddressLink = page.getByText(/change address/i);
    this.addressInput = page.locator('input[id^="react-select"]');
    this.dropdownOptions = page.locator('[class*="option"]');
    this.nextButton = page.getByRole('button', { name: 'Next' });
  
  }
  async navigateToAddressPage () {
    await this.page.goto('https://www.wonga.co.za/apply-new/address');
  }
  
  async completeAddressFlow(address) {
    await this.navigateToAddressPage();
   const searchText = address.split(',')[0].trim();
      console.log('Selected:', address);
    await this.changeAddressLink.click().catch(() => {});
    await this.addressInput.waitFor({ state: 'visible' });
    await this.addressInput.click();
    await this.addressInput.fill(searchText);
    await this.page.waitForTimeout(2000); // small delay to allow options to load
    await this.dropdownOptions.filter({ hasText: searchText }).first().click();
    await this.nextButton.click();
  }
}

