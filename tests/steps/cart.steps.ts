import { Then, When } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';
import { CartPage } from '../pages/cart.page';

When('I add Sauce Labs Backpack to the cart', async function (this: CustomWorld) {
  const cartPage = new CartPage(this.page);
  await cartPage.addBackpackToCart();
});

Then('I should see cart badge count {string}', async function (this: CustomWorld, count: string) {
  const cartPage = new CartPage(this.page);
  await cartPage.verifyCartBadgeCount(count);
});

When('I open the cart', async function (this: CustomWorld) {
  const cartPage = new CartPage(this.page);
  await cartPage.openCart();
});

Then('I should see Sauce Labs Backpack in the cart', async function (this: CustomWorld) {
  const cartPage = new CartPage(this.page);
  await cartPage.verifyBackpackInCart();
});