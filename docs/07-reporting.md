# Reporting

This document explains how test reporting works in the project, including Allure reports and artifact collection.

## Allure Reports

The project uses Allure for comprehensive test reporting. Allure provides rich HTML reports with test history, trends, and detailed test execution information.

### Generating Allure Reports

```bash
npm run allure:generate
npm run allure:open
```

### Allure Report Structure

- **Overview** - Test execution summary, duration statistics, environment information
- **Test Suites** - Tests organized by Parent Suite, Suite, Sub-Suite
- **Test Cases** - Execution status, steps, screenshots, attachments
- **History and Trends** - Duration, retry, and category trends
- **Categories** - Failed, Running, Skipped tests

### Allure Configuration

Allure is configured in [`playwright.config.js`](../playwright.config.js).

### Allure Steps

Break tests into steps for better reporting:

```javascript
await allure.step('1. Verify login page elements are visible', async () => {
  expect(await exampleLoginPage.isEmailInputVisible()).toBe(true);
});

await allure.step('2. Enter valid credentials', async () => {
  const email = process.env.TEST_USER_EMAIL || 'test@example.com';
  await exampleLoginPage.enterEmail(email);
  await exampleLoginPage.enterPassword(password);
});
```

## Screenshot Capture

- **Automatic**: Configured as `screenshot: 'only-on-failure'` in `playwright.config.js`
- **Manual**: `await AllureHelper.attachScreenShot(page);`

## Video Capture

Videos are recorded for failed tests: `video: 'retain-on-failure'`

## Trace Files

Traces are collected when tests are retried: `trace: 'on-first-retry'`

View traces: `npx playwright show-trace test-results/{test-name}/trace.zip`

## Playwright HTML Report

```bash
npx playwright show-report
```

## Artifact Collection

- **Test Failure Artifacts** - Screenshot, page source, error message, current URL
- **Console Logs** - Automatically captured on failure (saveAttachments fixture)
- **Browser Version** - Automatically saved (saveBrowserVersion fixture)

## Related Documentation

- [Utilities and Helpers](06-utilities-and-helpers.md) - AllureHelper usage
- [CI/CD Integration](05-ci-cd-integration.md) - Result upload process
- [Configuration](02-configuration.md) - Reporter configuration
