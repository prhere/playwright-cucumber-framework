import { expect, Locator, Page } from '@playwright/test';
import { testConfig } from '@config/testConfig';

export abstract class BasePage {
  protected readonly page: Page;
  protected readonly baseURL: string;

  constructor(page: Page, baseURL: string = testConfig.baseURL) {
    this.page = page;
    this.baseURL = baseURL;
  }

  async open(path = ''): Promise<void> {
    const target = path ? new URL(path, this.baseURL).toString() : this.baseURL;
    await this.page.goto(target);
  }

  async type(locator: Locator, value: string): Promise<void> {
    await locator.fill(value, { timeout: testConfig.defaultTimeout });
  }

  async click(locator: Locator): Promise<void> {
    await locator.click({ timeout: testConfig.defaultTimeout });
  }

  async assertText(locator: Locator, expected: string | RegExp): Promise<void> {
    await expect(locator).toHaveText(expected, { timeout: testConfig.defaultTimeout });
  }
}
