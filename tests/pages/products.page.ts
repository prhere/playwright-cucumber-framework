import { expect, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class ProductsPage extends BasePage {
  readonly productsTitle;
  readonly inventoryItemName;
  readonly productName;
  readonly productPrice;
  readonly backButton;

  constructor(page: Page) {
    super(page);
    this.productsTitle = this.page.locator('.title');
    this.inventoryItemName = this.page.locator('.inventory_item_name');
    this.productName = this.page.locator('.inventory_details_name');
    this.productPrice = this.page.locator('.inventory_details_price');
    this.backButton = this.page.locator('[data-test="back-to-products"]');
  }

  async assertProductsVisible(): Promise<void> {
    await expect(this.productsTitle).toContainText('Products');
  }

  async openProductDetails(productName: string): Promise<void> {
    await this.page.locator('.inventory_item_name', { hasText: productName }).click();
  }

  async assertProductName(expectedName: string): Promise<void> {
    await expect(this.productName).toContainText(expectedName);
  }

  async assertPriceVisible(): Promise<void> {
    await expect(this.productPrice).toContainText('$');
  }

  async goBackToProducts(): Promise<void> {
    await this.backButton.click();
  }
}