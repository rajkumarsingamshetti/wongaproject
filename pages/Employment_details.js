import { expect } from '@playwright/test';
export class EmploymentPage {

    constructor(page) {
        this.page = page;

        this.employmentStatus = page.locator('select[name="employmentStatus"]');
        this.industry = page.locator('select[name="industry"]');
        this.position = page.locator('select[name="position"]');
        this.incomeFrequency = page.locator('select[name="incomeFrequency"]');
        this.employerName = page.getByRole('textbox', { name: 'Employer name' });
        this.grossIncome = page.locator('input[name="grossIncome"]');
        this.netIncome = page.locator('input[name="netIncome"]');
        this.salaryDay = page.getByPlaceholder('Salary day');
        this.nextButton = page.getByRole('button', { name: 'Next' });
    }


    async navigateToEmploymentPage() {
        await this.page.goto('https://www.wonga.co.za/apply-new/employment');
    }
    async fillEmploymentDetails(employmentData, employmentStatus) {

        // Employment status
        await this.employmentStatus.selectOption({ label: employmentStatus });

        // Only for employed
        if (employmentStatus === 'Employed') {
            await expect(this.employerName).toBeVisible();
            await expect(this.industry).toBeVisible();
            await expect(this.position).toBeVisible();
            await this.employerName.fill(employmentData.employerName);
            await this.industry.selectOption({ label: employmentData.industry });
            await this.position.selectOption({ label: employmentData.position });
        }

        // Common fields
        await this.grossIncome.fill(employmentData.grossIncome);
        await this.netIncome.fill(employmentData.netIncome);
        await this.incomeFrequency.selectOption({ label: employmentData.incomeFrequency });
        await this.salaryDay.click();
        await this.page.getByRole('button', { name: employmentData.salaryDate }).click();
    }

    async clickNext() {
        await this.nextButton.click();
    }

    async completeEmploymentFlow(employmentData, employmentStatus) {
        await this.navigateToEmploymentPage();
        await this.fillEmploymentDetails(employmentData, employmentStatus);
        await this.clickNext();
    }
}