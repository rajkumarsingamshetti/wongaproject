import { expect } from '@playwright/test';

export class MonthlyFinances {

    constructor(page) {

        this.page = page;

        //locators
        this.loanRepayments = page.locator('#loanRepayments');
        this.livingExpenses = page.locator('#goods');
        this.nextButton = page.getByRole('button', { name: 'Next' });
        this.successMessage = page.getByText('Success');
    }

    // Navigation method
    async navigateToAffordabilityPage() {
        await this.page.goto('https://www.wonga.co.za/apply-new/affordability');
    }

    // Method to fill monthly finances form
    async fillMonthlyFinances(employmentData) {
        await this.loanRepayments.fill(employmentData.creditRepayments);
        await this.livingExpenses.fill(employmentData.livingExpenses);
    }

    async clickNext() {
        await this.nextButton.click();
    }

    async verifySuccessMessage() {
        await expect(this.successMessage).toBeVisible();
    }

    // Full flow method to execute all steps in sequence
    async completeMonthlyFinancesFlow(employmentData) {
        await this.navigateToAffordabilityPage();
        await this.fillMonthlyFinances(employmentData);
        await this.clickNext();
        await this.verifySuccessMessage();
    }
}