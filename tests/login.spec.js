const { test } = require('@playwright/test');
const { loginWithEmail } = require('../Helpers/loginWithEmail');
const { user } = require('../test-data/userdata');
import { HomePage } from '../pages/homepage';
test('login test', async ({ page }) => {
const homePage = new HomePage(page);
    await loginWithEmail(page, user);
    await homePage.fullFlow();

});