# Configuration

This document explains all configuration files and settings used in the project.

## Playwright Configuration

The main Playwright configuration is defined in [`playwright.config.js`](../playwright.config.js). This file contains all the settings for running tests locally and in CI environments.

### Key Configuration Settings

#### Base URL

```javascript
use: {
  baseURL: process.env.BASE_URL || 'https://example.com',
  // ...
}
```

The base URL is used for all `page.goto()` calls. When navigating, you can use relative paths:

```javascript
await page.goto('/'); // Navigates to baseURL + '/'
await page.goto('/dashboard'); // Navigates to baseURL + '/dashboard'
```

#### Timeouts

The project uses generous timeouts to handle slow network conditions:

```javascript
// Each test is given 5 minutes maximum time
timeout: 1000 * 60 * 5,

// Action timeout waiting for element to be clickable
actionTimeout: 1000 * 60,

// Navigation timeout between pages
navigationTimeout: 1000 * 60,

// Expect timeout
expect: {
  timeout: 1000 * 60
}
```

#### Viewport and Browser Settings

```javascript
viewport: { width: 1280, height: 720 },
headless: true,
launchOptions: {
  slowMo: 100 // Slows down operations by 100ms
}
```

#### Browser Projects

The project is configured to run tests on multiple browsers:

```javascript
projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  { name: 'msedge', use: { ...devices['Desktop Edge'] } }
]
```

#### Test ID Attribute

The project uses a custom test ID attribute for element identification:

```javascript
testIdAttribute: process.env.TEST_ID_ATTRIBUTE || 'data-testid'
```

This allows you to use `page.getByTestId()` with elements that have the configured attribute.

#### Timezone

Timezone is set to ensure consistent behavior across environments:

```javascript
timezoneId: process.env.TIMEZONE || 'America/New_York'
```

#### Trace and Video

```javascript
trace: 'on-first-retry',
screenshot: 'only-on-failure',
video: 'retain-on-failure'
```

### Reporter Configuration

The project uses multiple reporters including Allure. See [`playwright.config.js`](../playwright.config.js) for full configuration.

### Global Setup

The project includes a global setup file that runs before all tests:

```javascript
globalSetup: './global-setup.js'
```

The [`global-setup.js`](../global-setup.js) file copies Allure history from previous reports to maintain trend data.

## Environment Variables

The project uses environment variables for sensitive data and configuration. These are loaded from a `.env` file using `dotenv`.

### Required Environment Variables

Create a `.env` file in the project root with the following variables:

```bash
# Application Credentials
TEST_USER_EMAIL=test@example.com
TEST_USER_PASSWORD=password123

# Application Configuration
BASE_URL=https://example.com
TEST_ID_ATTRIBUTE=data-testid
TIMEZONE=America/New_York
```

### Loading Environment Variables

Environment variables are loaded in the configuration files using ESM:

```javascript
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '.env') });
```

### Using Environment Variables in Tests

```javascript
const email = process.env.TEST_USER_EMAIL || 'test@example.com';
const password = process.env.TEST_USER_PASSWORD || 'password123';
await exampleLoginPage.enterEmail(email);
await exampleLoginPage.enterPassword(password);
```

## Related Documentation

- [CI/CD Integration](05-ci-cd-integration.md) - CI/CD configuration details
- [Project Setup](08-project-setup.md) - Initial setup and configuration
- [Architecture Overview](01-architecture-overview.md) - Project structure
