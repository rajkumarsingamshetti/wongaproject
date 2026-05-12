import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/homepage';
import { user } from '../test-data/userData.js';
import { EmploymentPage } from '../pages/Employment_details.js';
import { getRandomEmploymentData } from '../test-data/employmentData.js';
test('employment details test', async ({ page }) => {

    const home = new HomePage(page);
    const loginPage = new LoginPage(page);
    const employmentPage = new EmploymentPage(page);
    const employmentData = getRandomEmploymentData();
     await loginPage.fullLogin(user.email, user.password); // cleaner and more maintainable
   await home.fullFlow(); 
    // await page.goto('https://www.wonga.co.za/apply-new/employment');
    // console.log('Employment data used for the test:', employmentData);
await  await page.waitForLoadState('networkidle');
    await employmentPage.completeEmploymentFlow(
        employmentData,
        'Employed'
    );
    
});