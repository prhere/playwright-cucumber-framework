import { defineConfig, devices } from '@playwright/test';
import { isCI, testConfig } from './tests/config/testConfig';

export default defineConfig({
  testDir: 'tests',
  timeout: testConfig.defaultTimeout,
  expect: {
    timeout: testConfig.defaultTimeout,
  },
  retries: isCI ? 2 : 0,
  reporter: [['list'], ['html', { outputFolder: 'reports/playwright-html', open: 'never' }]],
  use: {
    baseURL: testConfig.baseURL,
    headless: testConfig.headless || isCI,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
