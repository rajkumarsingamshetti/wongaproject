import { expect } from '@playwright/test';

export class MyDetailsPage {
  constructor(page) {
    this.page = page;
/// Dropdowns locators
    this.maritalStatus = page.locator('select[name="maritalStatus"]');
    this.homeStatus = page.locator('select[name="homeStatus"]');
    this.antenuptialRadio = page.getByRole('radio', { name: /antenuptial contract/i });
    this.communityPropertyRadio = page.getByRole('radio', { name: /married in community of property/i });
    this.nextButton = page.getByRole('button', { name: 'Next' });
    this.popup = page.locator('#snackbar-root');
  }

  // Method to fill details form with conditional logic for married status

    async navigateToMyDetailsPage () {
    await this.page.goto('https://www.wonga.co.za/apply-new/my-details');
  }

  async fillDetails(maritalStatus, homeStatus) {

    await this.maritalStatus.selectOption({ label: maritalStatus });

    // Only for Married status, verify radio options and select one
    if (maritalStatus === 'Married') {
      await expect(this.antenuptialRadio).toBeVisible();
      await expect(this.communityPropertyRadio).toBeVisible();
      await this.antenuptialRadio.check();
    }

    await this.homeStatus.selectOption({ label: homeStatus });
  }

  async clickNext() {
    await this.nextButton.click();
  }

  async verifySuccessMessage() {
    await expect(this.popup).toContainText('Customer Details saved');
  }

  async completeForm(maritalStatus, homeStatus) {
      await this.navigateToMyDetailsPage();
    await this.fillDetails(maritalStatus, homeStatus);
    await this.clickNext();
    await this.verifySuccessMessage();
  }
}