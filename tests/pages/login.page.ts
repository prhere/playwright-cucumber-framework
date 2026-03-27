import { expect, Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  private usernameInput = '#user-name';
  private passwordInput = '#password';
  private loginButton = '#login-button';
  private productsTitle = '.title';

  async login(username: string, password: string): Promise<void> {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }

  async verifyProductsPage(): Promise<void> {
    await expect(this.page.locator(this.productsTitle)).toContainText('Products');
  }
}