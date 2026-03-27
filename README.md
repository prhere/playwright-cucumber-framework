# Playwright + Cucumber + TypeScript Boilerplate

A robust, scalable end-to-end automation framework that combines [Playwright](https://playwright.dev/), [Cucumber](https://cucumber.io/), and TypeScript with the Page Object Model (POM) pattern. It ships with opinionated defaults, sample tests, and CI/CD integration so you can focus on writing business-facing scenarios.

## Features
- ✅ **TypeScript-first** project with strict compiler settings and path aliases
- ✅ **Cucumber BDD** workflow with parallel execution, tags, and HTML/JSON reports
- ✅ **Playwright Page Objects** that encapsulate locators and business-friendly actions
- ✅ **Environment-driven config** via `.env` + `tests/config/testConfig.ts`
- ✅ **Sample feature files & steps** to showcase navigation and search scenarios
- ✅ **GitHub Actions pipeline** for green CI, artifacts, and Playwright browser provisioning
- ✅ **Rich cucumber artifacts** (HTML/JSON/NDJSON + screenshots on failure) ready for CI insights

## Getting Started
1. **Install dependencies**
   ```bash
   npm install
   npm run setup   # installs Playwright browsers
   ```
2. **Populate env vars (optional)**
   ```bash
   cp .env.example .env
   # edit BASE_URL, TEST_ENV, TAGS, etc.
   ```
3. **Run tests locally**
   ```bash
   npm run test:e2e             # headless (default)
   BROWSER=firefox npm run test # choose browser
   HEADLESS=false npm run test:headed
   TAGS='@smoke' npm run test:e2e
   ```

## Project Structure
```
├── cucumber.config.ts        # Cucumber runner options (paths, reporters, parallelism)
├── playwright.config.ts      # Playwright shared config (retries, reporters, devices)
├── tests/
│   ├── config/testConfig.ts  # Runtime config derived from env vars
│   ├── features/*.feature    # Business-readable scenarios
│   ├── pages/                # Page Object Model classes
│   ├── steps/                # Step definitions that call POM methods
│   └── support/              # Hooks + custom world + reporting helpers
└── .github/workflows/ci.yml  # GitHub Actions pipeline
```

## Extending the Framework
- **Tune cucumber reporting** via `.env` (`CUCUMBER_REPORTS_DIR`, `CUCUMBER_SCREENSHOTS_DIR`, `CUCUMBER_DRY_RUN`) and customize `cucumber.config.ts`
- **Add new pages** inside `tests/pages` extending `BasePage`
- **Create new scenarios** in `tests/features` and bind them via step defs
- **Use tags** (`@smoke`, `@regression`, etc.) to control execution with `TAGS` env var
- **Tune concurrency** via `CUCUMBER_PARALLEL` or Playwright config for heavier suites
- **Wire different environments** by updating `tests/config/testConfig.ts` and `.env`

## Continuous Integration
The provided GitHub Actions workflow runs on pushes and PRs:
1. Caches Node modules
2. Installs Playwright browsers
3. Executes Cucumber scenarios in CI mode
4. Uploads HTML + JSON reports from `reports/`

Feel free to replicate the job in your preferred CI/CD system (Azure DevOps, GitLab, Jenkins) using the same npm commands. HTML, JSON, and NDJSON message outputs are generated per run, and failed steps automatically attach screenshots + the active URL as cucumber embeddings for quick triage.

## Troubleshooting
- Run `npx playwright install --with-deps` if browsers are missing
- Use `DEBUG=pw:api npm run test:e2e` for verbose Playwright logs
- Delete the `reports/` folder (`npm run clean`) if artifacts lock up on Windows/macOS

Happy testing! 🎯
