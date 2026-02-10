# Test Development

This document provides guidelines for writing tests following the project's patterns and best practices.

## Test File Structure

Test files are located in the `tests/` directory and follow the naming convention: `{module}-{feature}.spec.js`.

### Example: `example-login.spec.js`

```javascript
import { test, expect } from '../lib/page-object-fixtures.js';
import * as allure from 'allure-js-commons';
import AllureHelper from '../lib/allure-helper.js';
import { captureTestFailure } from '../lib/test-failure-capture.js';

test.beforeEach(async ({ exampleLoginPage, waitForPageLoad }) => {
  await exampleLoginPage.navigateToLogin();
  await waitForPageLoad();
});

test('TC-001: Successful Login with Valid Credentials', async ({ page, exampleLoginPage }) => {
  await AllureHelper.applyTestMetadata({
    displayName: 'Successful Login with Valid Credentials',
    owner: 'QA Automation Team',
    tags: ['login', 'authentication', 'smoke', 'critical'],
    severity: 'critical',
    epic: 'Authentication',
    feature: 'Login',
    story: 'User Login',
    parentSuite: 'Authentication Suite',
    suite: 'Login Tests',
    subSuite: 'Positive Tests'
  });

  await allure.step('1. Verify login page elements are visible', async () => {
    expect(await exampleLoginPage.isEmailInputVisible()).toBe(true);
    expect(await exampleLoginPage.isPasswordInputVisible()).toBe(true);
  });

  await allure.step('2. Enter valid credentials', async () => {
    const email = process.env.TEST_USER_EMAIL || 'test@example.com';
    const password = process.env.TEST_USER_PASSWORD || 'password123';
    await exampleLoginPage.enterEmail(email);
    await exampleLoginPage.enterPassword(password);
  });

  await allure.step('3. Submit login form', async () => {
    await exampleLoginPage.clickSubmit();
  });

  await allure.step('4. Verify successful login', async () => {
    await exampleLoginPage.waitForSuccessfulLogin('/dashboard');
    expect(await exampleLoginPage.isSuccessMessageVisible()).toBe(true);
    await AllureHelper.attachScreenShot(page);
  });
});

test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    const error = new Error(`Test failed with status: ${testInfo.status}`);
    await captureTestFailure(page, testInfo, error);
  }
});
```

## Locator Strategy

The project follows Playwright's recommended locator priority order. **Always use this order when selecting locators:**

1. **`getByRole()`** - Most reliable
2. **`getByText()`** - Match visible text
3. **`getByLabel()`** - Match form labels
4. **`getByPlaceholder()`** - Match placeholder text
5. **`getByTestId()`** - Match test ID attribute
6. **`locator()`** - CSS selector or XPath (use as last resort)

### Important: No Direct Locators in Tests

**Never use locators directly in test files.** Always use page object methods:

```javascript
// Bad - Direct locator usage
await page.getByRole('button', { name: 'Submit' }).click();

// Good - Use page object method
await exampleLoginPage.clickSubmit();
```

## Test Metadata

All tests should include metadata for Allure reporting:

```javascript
await AllureHelper.applyTestMetadata({
  displayName: 'Successful Login',
  owner: 'QA Automation Team',
  tags: ['login', 'authentication', 'smoke'],
  severity: 'critical',
  epic: 'Authentication',
  feature: 'Login',
  story: 'User Login',
  parentSuite: 'Authentication Suite',
  suite: 'Login Tests',
  subSuite: 'Positive Tests'
});
```

## Test Data Management

### Using Constants

Static test data is stored in [`data/example-data.json`](../data/example-data.json):

```javascript
import exampleData from '../data/example-data.json';

await exampleDashboardPage.enterUserData(exampleData.users.validUser.firstName);
```

### Using Environment Variables

For credentials and sensitive data:

```javascript
const email = process.env.TEST_USER_EMAIL || 'test@example.com';
const password = process.env.TEST_USER_PASSWORD || 'password123';
await exampleLoginPage.enterEmail(email);
await exampleLoginPage.enterPassword(password);
```

## Related Documentation

- [Page Objects](04-page-objects.md) - Creating page objects for your tests
- [Architecture Overview](01-architecture-overview.md) - Understanding the project structure
- [Configuration](02-configuration.md) - Configuration details
- [Reporting](07-reporting.md) - Understanding test reports
