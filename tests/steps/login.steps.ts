import { Then, When } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';
import { LoginPage } from '../pages/login.page';

When(
  'I login with username {string} and password {string}',
  async function (this: CustomWorld, username: string, password: string) {
    const loginPage = new LoginPage(this.page);
    await loginPage.login(username, password);
  }
);

Then('I should see the products page', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.verifyProductsPage();
});