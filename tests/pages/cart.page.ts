import { expect, Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  private addToCartBackpackButton = '#add-to-cart-sauce-labs-backpack';
  private cartBadge = '.shopping_cart_badge';
  private cartIcon = '.shopping_cart_link';
  private cartItemName = '.inventory_item_name';

  async addBackpackToCart(): Promise<void> {
    await this.page.click(this.addToCartBackpackButton);
  }

  async verifyCartBadgeCount(count: string): Promise<void> {
    await expect(this.page.locator(this.cartBadge)).toHaveText(count);
  }

  async openCart(): Promise<void> {
    await this.page.click(this.cartIcon);
  }

  async verifyBackpackInCart(): Promise<void> {
    await expect(this.page.locator(this.cartItemName)).toContainText('Sauce Labs Backpack');
  }
}