import { After, AfterAll, Before, BeforeAll, ITestCaseHookParameter, setDefaultTimeout, Status } from '@cucumber/cucumber';
import { Browser, chromium, firefox, webkit } from '@playwright/test';
import path from 'path';
import fs from 'fs';
import { CustomWorld } from './world';
import { isCI, testConfig } from '@config/testConfig';
import { ensureReportingFolders, SCREENSHOTS_DIR } from '@support/reportManager';

let browser: Browser;

const getBrowserLauncher = () => {
  const browserName = (process.env.BROWSER ?? 'chromium').toLowerCase();

  switch (browserName) {
    case 'firefox':
      return firefox;
    case 'webkit':
      return webkit;
    default:
      return chromium;
  }
};

setDefaultTimeout(testConfig.defaultTimeout + 10000);

BeforeAll(async () => {
  ensureReportingFolders();
  const launcher = getBrowserLauncher();
  browser = await launcher.launch({
    headless: testConfig.headless || isCI,
    args: process.env.CI ? ['--no-sandbox'] : [],
  });
});

Before(async function (this: CustomWorld) {
  this.context = await browser.newContext();
  this.page = await this.context.newPage();
});

After(async function (this: CustomWorld, { result }: ITestCaseHookParameter) {
  if (result?.status === Status.FAILED && this.page) {
    const fileName = `${Date.now()}-${Math.random().toString(16).slice(2)}.png`;
    const targetPath = path.resolve(process.cwd(), SCREENSHOTS_DIR, fileName);
    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    const screenshot = await this.page.screenshot({ path: targetPath, fullPage: true });
    await this.attach(screenshot, 'image/png');
    await this.attach(`Screenshot saved to ${targetPath}`, 'text/plain');
    await this.attach(JSON.stringify({ url: this.page.url() }), 'application/json');
  }

  await this.page?.close();
  await this.context?.close();
});

AfterAll(async () => {
  await browser?.close();
});
