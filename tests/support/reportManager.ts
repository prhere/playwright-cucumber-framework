import fs from 'fs';
import path from 'path';

const ensureDir = (target: string): string => {
  const absolutePath = path.resolve(process.cwd(), target);
  fs.mkdirSync(absolutePath, { recursive: true });
  return absolutePath;
};

export const REPORTS_BASE_DIR = process.env.REPORTS_BASE_DIR ?? 'reports';
export const CUCUMBER_REPORTS_DIR = process.env.CUCUMBER_REPORTS_DIR ?? path.join(REPORTS_BASE_DIR, 'cucumber');
export const SCREENSHOTS_DIR = process.env.CUCUMBER_SCREENSHOTS_DIR ?? path.join(REPORTS_BASE_DIR, 'screenshots');

export const ensureReportingFolders = (): void => {
  ensureDir(REPORTS_BASE_DIR);
  ensureDir(CUCUMBER_REPORTS_DIR);
  ensureDir(SCREENSHOTS_DIR);
};
