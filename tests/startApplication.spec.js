import { test } from '@playwright/test';

import { user } from '../test-data/userData';
import { loginAndStartApplication } from '../Helpers/loginAndStartApplication';

test('login and start application', async ({ page }) => {

    await loginAndStartApplication(
        page,
        user
    );
});