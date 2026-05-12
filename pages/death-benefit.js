// pages/DeathBenefitDecisionPage.js

import { expect } from '@playwright/test';

export class DeathBenefitDecisionPage {

    constructor(page) {

        this.page = page;

        // Locators 
        this.deathBenefitHeading = page.getByRole('heading', { name: /Death Benefit/i });
        this.continueWithDeathBenefitButton = page.getByRole('button', { name: 'Continue with Death Benefit' });
        this.continueWithCreditLifeButton = page.getByRole('button', { name: 'Continue with Credit Life' });
        this.processingText = page.getByText('We are processing your application');
        this.resultHeading = page.getByRole('heading', { name: /Unfortunately|Congratulations/i });
        this.loanRepaymentHeading = page.getByRole('heading', { name: /Loan repayment details/i });
        this.continueButton = page.getByRole('button', { name: 'Continue' });
    }


 async navigateToDeathBenefitPage () {
    await this.page.goto('https://www.wonga.co.za/apply-new/death-benefit');
  }


    async verifyDeathBenefitPage() {
        await expect(this.deathBenefitHeading).toBeVisible();
    }

    async chooseDeathBenefit() {
        await this.navigateToDeathBenefitPage();
        await this.verifyDeathBenefitPage();
        await this.continueWithDeathBenefitButton.click();
        await expect(this.processingText).toBeVisible();
        await expect(this.resultHeading).toBeVisible({ timeout: 300000 });
        console.log(await this.resultHeading.textContent());
    }

    async chooseCreditLife() {
         await this.navigateToDeathBenefitPage();
        await this.verifyDeathBenefitPage();
        await this.continueWithCreditLifeButton.click();
        await expect(this.loanRepaymentHeading).toBeVisible();
        await this.continueButton.click();
    }
}