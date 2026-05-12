import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/homepage';
import { user } from '../test-data/userdata';
test('user can login and start application', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);    
    await loginPage.fullLogin(user.email, user.password);
await homePage.fullFlow();
});