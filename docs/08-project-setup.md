# Project Setup

This document provides step-by-step instructions for setting up the project locally.

## Prerequisites

- **Node.js** - Version 18+ (LTS recommended)
- **npm** - Comes with Node.js
- **Git** - For version control

### Verify Installation

```bash
node --version
npm --version
git --version
```

## Installation Steps

### 1. Clone the Repository

```bash
git clone <repository-url>
cd playwright-js-reference-project
```

### 2. Install Dependencies

```bash
npm install
```

This installs:
- Playwright and browser binaries
- Allure reporting tools
- Winston, dotenv, and other dependencies

### 3. Install Playwright Browsers

#### Basic Installation (Chrome Only)

```bash
npx playwright install chromium --with-deps
```

#### Multi-Browser Installation (Recommended)

```bash
npx playwright install chromium msedge firefox webkit --with-deps
```

### 4. Set Up Environment Variables

```bash
cp .env.example .env
```

Edit `.env` with your application credentials:

```bash
BASE_URL=https://your-app.com
TEST_USER_EMAIL=test@example.com
TEST_USER_PASSWORD=password123
```

### 5. Verify Installation

```bash
npm run test:smoke-chrome
```

## Dependencies Overview

### Core Dependencies

- **@playwright/test** - Playwright testing framework
- **dotenv** - Environment variable management

### Testing and Reporting

- **allure-playwright** - Allure reporter for Playwright
- **allure-commandline** - Allure CLI tools
- **allure-js-commons** - Allure JavaScript utilities

### Utilities

- **winston** - Logging
- **adm-zip** - ZIP file creation
- **@faker-js/faker** - Fake data generation

## NPM Scripts Reference

### Test Execution

```bash
npm run test:smoke-chrome    # Chrome
npm run test:smoke-edge     # Edge
npm run test:smoke-firefox  # Firefox
npm run test:smoke-safari   # Safari/WebKit
npm run test:regression     # All tests on Chromium
```

### Reporting

```bash
npm run allure:generate     # Generate Allure report
npm run allure:open         # Open Allure report
```

### Code Quality

```bash
npm run lint                # Lint all files
npm run lint:tests          # Lint tests, page-objects, lib
```

## Project Structure

```
playwright-js-reference-project/
├── .env                    # Environment variables (create this)
├── .github/                # GitHub Actions workflows
├── lib/                    # Utilities and base classes
├── page-objects/           # Page Object Model classes
├── tests/                  # Test specifications
├── data/                   # Test data
├── docs/                   # Documentation
├── package.json
├── playwright.config.js
└── global-setup.js
```

## First Test Run

```bash
# Run specific test file
npx playwright test tests/example-login.spec.js

# Run all tests
npm run test:regression

# View results
npm run allure:generate
npm run allure:open
```

## Troubleshooting

### Browser Installation Fails

- On Linux: Install system dependencies with `sudo npx playwright install-deps`
- On macOS/Windows: Usually works automatically

### Environment Variables Not Loading

- Ensure `.env` file exists in project root
- Verify variable names match exactly

### Allure Report Not Generating

- Ensure `allure-results/` directory exists after running tests
- Run `npm run allure:generate` after tests complete

### Tests Timeout

- Check network connectivity
- Verify base URL is accessible
- Increase timeout in `playwright.config.js` if needed

## Next Steps

1. [Architecture Overview](01-architecture-overview.md)
2. [Test Development](03-test-development.md)
3. [Page Objects](04-page-objects.md)
4. [CI/CD Integration](05-ci-cd-integration.md)

## Related Documentation

- [Configuration](02-configuration.md) - Detailed configuration guide
- [Architecture Overview](01-architecture-overview.md) - Project structure
- [Test Development](03-test-development.md) - Writing tests
