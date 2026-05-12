const { LoginPage } = require('../pages/LoginPage');

async function loginWithEmail(page, user) {
    const loginPage = new LoginPage(page);

    await loginPage.fullLogin(user.email, user.password);
}

module.exports = { loginWithEmail };