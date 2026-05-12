// pages/BankDetailsPage.js

import { expect } from '@playwright/test';

export class BankDetailsPage {

    constructor(page) {
        this.page = page;
        this.bankName = page.locator('select[name="bankName"]');
        this.accountNumber = page.locator('input[name="accountNumber"]');
        this.accountType = page.locator('select[name="accountType"]');
        this.nextButton = page.getByRole('button', { name: 'Next' });
        this.successMessage = page.getByText('Success');
    }

    async navigateToBankDetailsPage() {
        await this.page.goto('https://www.wonga.co.za/apply-new/bank');
    }
    async fillBankDetails(BankData) {
        await this.bankName.selectOption({ label: BankData.bankName });
        await this.accountNumber.fill(BankData.accountNumber);
        await this.accountType.selectOption({ label: BankData.accountType });
    }

    async clickNext() {
        await this.nextButton.click();
    }

    async verifySuccessMessage() {
        await expect(this.successMessage).toBeVisible();
    }

    async completeBankDetailsFlow(BankData) {
        await this.navigateToBankDetailsPage();
        await this.fillBankDetails(BankData);
        await this.clickNext();
        await this.verifySuccessMessage();
    }
}