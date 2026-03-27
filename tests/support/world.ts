import { IWorldOptions, setWorldConstructor, World } from '@cucumber/cucumber';
import { BrowserContext, Page } from '@playwright/test';
import { testConfig } from '@config/testConfig';

export interface WorldState {
  [key: string]: unknown;
}

export class CustomWorld extends World<WorldState> {
  page!: Page;
  context!: BrowserContext;
  readonly sharedState = new Map<string, unknown>();
  readonly baseURL: string;

  constructor(options: IWorldOptions) {
    super(options);
    this.baseURL = testConfig.baseURL;
  }

  setValue<T>(key: string, value: T): void {
    this.sharedState.set(key, value);
  }

  getValue<T>(key: string): T | undefined {
    return this.sharedState.get(key) as T | undefined;
  }
}

setWorldConstructor(CustomWorld);
