import path from 'path';

const reportsBaseDir = process.env.CUCUMBER_REPORTS_DIR ?? path.join('reports', 'cucumber');
const htmlReport = path.join(reportsBaseDir, 'cucumber-report.html');
const jsonReport = path.join(reportsBaseDir, 'cucumber-report.json');
const messageReport = path.join(reportsBaseDir, 'cucumber-report.ndjson');

const config = {
  default: {
    publishQuiet: true,
    dryRun: process.env.CUCUMBER_DRY_RUN === 'true',
    strict: true,
    parallel: Number(process.env.CUCUMBER_PARALLEL ?? 2),
    tags: process.env.TAGS,
    paths: ['tests/features/**/*.feature'],
    require: ['tests/steps/**/*.ts', 'tests/support/hooks.ts'],
    requireModule: ['ts-node/register', 'tsconfig-paths/register'],
    format: [
      'progress-bar',
      'summary',
      `html:${htmlReport}`,
      `json:${jsonReport}`,
      `message:${messageReport}`,
    ],
    formatOptions: {
      snippetInterface: 'async-await',
      colorsEnabled: true,
    },
    worldParameters: {},
  },
};

export default config;
