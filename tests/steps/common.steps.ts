import { Given, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

Given('I navigate to the application home page', async function (this: CustomWorld) {
  await this.page.goto('https://www.saucedemo.com/');
});

Then('the page title should contain {string}', async function (this: CustomWorld, expected: string) {
  await expect(this.page).toHaveTitle(new RegExp(expected, 'i'));
});