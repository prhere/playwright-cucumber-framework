import { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class HomePage extends BasePage {
  readonly getStartedLink: Locator;
  readonly heroTitle: Locator;
  readonly searchToggle: Locator;
  readonly searchInput: Locator;
  readonly searchResults: Locator;

  constructor(page: Page) {
    super(page);
    this.getStartedLink = this.page.getByRole('link', { name: 'Get started' });
    this.heroTitle = this.page.getByRole('heading', { level: 1 });
    this.searchToggle = this.page.getByLabel('Search');
    this.searchInput = this.page.getByPlaceholder('Search docs');
    this.searchResults = this.page.locator('[data-search-results]');
  }

  async goto(): Promise<void> {
    await this.open();
  }

  async openGettingStarted(): Promise<void> {
    await this.click(this.getStartedLink);
  }

  async searchFor(term: string): Promise<void> {
    await this.click(this.searchToggle);
    await this.type(this.searchInput, term);
  }
}
