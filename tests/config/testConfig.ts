import dotenv from 'dotenv';

dotenv.config();

export type EnvironmentName = 'local' | 'staging';

export interface RuntimeConfig {
  name: EnvironmentName;
  baseURL: string;
  defaultTimeout: number;
  headless: boolean;
}

const environments: Record<EnvironmentName, RuntimeConfig> = {
  local: {
    name: 'local',
    baseURL: 'https://playwright.dev',
    defaultTimeout: 30000,
    headless: process.env.HEADLESS !== 'false',
  },
  staging: {
    name: 'staging',
    baseURL: 'https://demo.playwright.dev/todomvc',
    defaultTimeout: 30000,
    headless: process.env.HEADLESS !== 'false',
  },
};

const deriveConfig = (): RuntimeConfig => {
  const env = (process.env.TEST_ENV as EnvironmentName) ?? 'local';
  const fallback = environments.local;
  const selected = environments[env] ?? fallback;

  return {
    ...selected,
    baseURL: process.env.BASE_URL ?? selected.baseURL,
    defaultTimeout: Number(process.env.DEFAULT_TIMEOUT ?? selected.defaultTimeout),
    headless: process.env.HEADLESS !== 'false',
  };
};

export const testConfig = deriveConfig();
export const isCI = process.env.CI === 'true';
