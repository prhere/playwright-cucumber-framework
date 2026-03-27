import { Then, When } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';
import { ProductsPage } from '../pages/products.page';

const getProductsPage = (world: CustomWorld) => new ProductsPage(world.page);

When('I open product details for {string}', async function (this: CustomWorld, productName: string) {
  await getProductsPage(this).openProductDetails(productName);
});

Then('I should see product name {string}', async function (this: CustomWorld, productName: string) {
  await getProductsPage(this).assertProductName(productName);
});

Then('I should see the product price', async function (this: CustomWorld) {
  await getProductsPage(this).assertPriceVisible();
});

When('I go back to the products page', async function (this: CustomWorld) {
  await getProductsPage(this).goBackToProducts();
});

