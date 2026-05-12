import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/homepage';
//import { VerifyNumberPage } from '../pages/VerifyNumberPage';
import { user } from '../test-data/userData.js';
import { getRandomAddress } from '../test-data/addressData.js';
import { MyDetailsPage } from '../pages/MyDetailsPage';
import { AddressPage } from '../pages/AddressPage';
import { EmploymentPage } from '../pages/Employment_details.js';
import { getRandomEmploymentData } from '../test-data/employmentData.js';
import { MonthlyFinances } from '../pages/MonthlyFinances';
import { getRandomBankData} from '../test-data/bankdata.js';
import { BankDetailsPage } from '../pages/BankDetailsPage.js';
import { DeathBenefitDecisionPage } from '../pages/death-benefit.js';
// Generate a random address before the test runs
//const employmentData = getRandomEmploymentData();

test('end to end test', async ({ page }) => {
 test.setTimeout(300000);
  const home = new HomePage(page);
  const loginPage = new LoginPage(page);
  //const verifyNumberPage = new VerifyNumberPage(page);
  const myDetailsPage = new MyDetailsPage(page);
  const addressPage = new AddressPage(page);
  const employmentPage = new EmploymentPage(page);
  const employmentData = getRandomEmploymentData();
  const monthlyFinancesPage = new MonthlyFinances(page);
  const BankData=getRandomBankData();
  const bankDetailsPage = new BankDetailsPage(page);
  const deathbenefitPage = new DeathBenefitDecisionPage(page);
  //////////////////////////////////////////////////////////////////////////////
  await loginPage.fullLogin(user.email, user.password); // cleaner and more maintainable
  await home.fullFlow(); // cleaner and more maintainable
//   await verifyNumberPage.fullflow();
//   await myDetailsPage.completeForm('Married', 'Tenant');
//   await addressPage.completeAddressFlow(address); // cleaner and more maintainable
//   await page.goto('https://www.wonga.co.za/apply-new/employment');
//   console.log('Employment data used for the test:', employmentData);
//     await employmentPage.completeEmploymentFlow(employmentData,'Employed' );
//   await page.goto("https://www.wonga.co.za/apply-new/affordability");
//   await monthlyFinancesPage.completeMonthlyFinancesFlow(employmentData);
   //await bankDetailsPage.completeBankDetailsFlow(BankData);

 
await deathbenefitPage.chooseDeathBenefit();
//await deathbenefitPage.chooseCreditLife();
await page.waitForLoadState('networkidle');
const heading = page.getByRole('heading', {
  name: /Unfortunately|Congratulations/i
});
await expect(heading).toBeVisible({ timeout: 30000 });
console.log(await heading.textContent());
});