# Playwright JavaScript Reference Project

A comprehensive, production-ready Playwright automation framework built with vanilla JavaScript (ES6+ ESM). No compilation required—Node.js 18+ runs modern JavaScript natively.

## Quick Start

### Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm** or **yarn**

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install Playwright browsers:**
   ```bash
   npx playwright install chromium --with-deps
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your application's configuration.

## Running Tests

```bash
# Chrome
npm run test:smoke-chrome

# All browsers
npm run test:regression

# Specific test file
npx playwright test tests/example-login.spec.js

# UI mode
npx playwright test --ui
```

## Project Structure

```
playwright-js-reference-project/
├── lib/                    # Core utilities and base classes
│   ├── basepage.js        # BasePage class with common methods
│   ├── allure-helper.js   # Allure reporting utilities
│   ├── helpers-fixtures.js # Playwright fixtures
│   ├── page-object-fixtures.js # Page Object fixtures
│   ├── helper-functions.js # Utility functions
│   ├── logger.js          # Logging utility
│   └── test-failure-capture.js # Test failure artifact capture
├── page-objects/          # Page Object Model classes
│   ├── example-login-page.js
│   └── example-dashboard-page.js
├── tests/                 # Test specifications
│   ├── example-login.spec.js
│   └── example-dashboard.spec.js
├── data/                  # Test data
│   └── example-data.json
├── playwright.config.js   # Playwright configuration
├── global-setup.js        # Global setup
└── package.json           # Dependencies and scripts
```

## Key Features

- **Vanilla JavaScript** — ES6+ with ESM, no TypeScript or build step
- **Page Object Model** — Maintainable and reusable test code
- **Multi-browser Testing** — Chrome, Edge, Firefox, Safari
- **Allure Reporting** — Rich HTML reports
- **Fixtures Pattern** — Dependency injection for tests
- **CI/CD Ready** — GitHub Actions workflow included

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run test:smoke-chrome` | Run smoke tests on Chrome |
| `npm run test:smoke-edge` | Run smoke tests on Edge |
| `npm run test:smoke-firefox` | Run smoke tests on Firefox |
| `npm run test:smoke-safari` | Run smoke tests on Safari/WebKit |
| `npm run test:regression` | Run all regression tests |
| `npm run allure:generate` | Generate Allure report |
| `npm run allure:open` | Open Allure report |
| `npm run lint:tests` | Lint test files |

## License

ISC
