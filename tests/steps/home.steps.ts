import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { HomePage } from '@pages/home.page';
import { CustomWorld } from '@support/world';

const getPage = (world: CustomWorld) => new HomePage(world.page);

Given('I am on the Playwright marketing site', async function (this: CustomWorld) {
  const homePage = getPage(this);
  await homePage.goto();
});

When('I search the docs for {string}', async function (this: CustomWorld, query: string) {
  const homePage = getPage(this);
  await homePage.searchFor(query);
});

Then('I should see search results mentioning {string}', async function (this: CustomWorld, expected: string) {
  const homePage = getPage(this);
  await expect(homePage.searchResults).toContainText(expected, { timeout: 5000 });
});

When('I open the getting started guide', async function (this: CustomWorld) {
  const homePage = getPage(this);
  await homePage.openGettingStarted();
});

Then('I should land on documentation containing {string}', async function (this: CustomWorld, expected: string) {
  await expect(this.page.locator('main')).toContainText(expected, { timeout: 10000 });
});
