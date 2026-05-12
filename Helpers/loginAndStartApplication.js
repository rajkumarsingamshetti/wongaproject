const { LoginPage } = require('../pages/LoginPage');
const { HomePage } = require('../pages/homepage');

async function loginAndStartApplication(page, user) {

  const loginPage = new LoginPage(page);

  const home = new HomePage(page);

  await loginPage.fullLogin(
    user.email,
    user.password
  );

  await home.fullFlow();
}

module.exports = {
  loginAndStartApplication,
};