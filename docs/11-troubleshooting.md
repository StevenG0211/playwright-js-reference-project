# Troubleshooting Guide

This guide covers common issues and solutions when working with the Playwright automation framework.

## Common Issues and Solutions

### Tests Fail Immediately

**Solutions:**
1. Check BASE_URL in `.env`
2. Verify application is accessible
3. Check network connectivity
4. Verify environment variables are loaded

### Element Not Found Errors

**Solutions:**
1. Use Playwright's recommended locators (getByRole, getByText, etc.)
2. Add explicit waits: `await basePage.waitForElementToBeVisible(locator)`
3. Check if element is in iframe - use `frameLocator`
4. Verify element is not hidden

### Timeout Errors

**Solutions:**
1. Increase timeout in `playwright.config.js`
2. Check network conditions
3. Use appropriate wait strategies: `waitForLoadState('networkidle')`

### Flaky Tests

**Solutions:**
1. Add explicit waits before interactions
2. Enable retries: `retries: process.env.CI ? 2 : 0`
3. Avoid hard-coded waits - prefer `waitForLoadState` or `waitFor`
4. Check for race conditions

### Browser Not Found Errors

```bash
npx playwright install chromium msedge firefox webkit --with-deps
```

### Allure Report Not Generating

```bash
ls -la allure-results/
npm run allure:generate
npm list allure-commandline
```

### Environment Variables Not Loading

- Ensure `.env` exists in project root
- Verify dotenv configuration in `playwright.config.js`
- Check variable names are case-sensitive

### Tests Run Slowly

1. Enable parallel execution: `fullyParallel: true`
2. Adjust workers: `workers: process.env.CI ? 1 : 4`
3. Optimize waits - avoid unnecessary `waitForTimeout`
4. Run in headless mode

### Screenshots Not Attaching

- Check `screenshot: 'only-on-failure'` in config
- Use `await AllureHelper.attachScreenShot(page)` for manual capture

### CI/CD Pipeline Failures

1. Verify GitHub Secrets are set correctly
2. Check browser installation step in workflow
3. Increase timeouts for CI environments
4. Review GitHub Actions logs

## Debugging Tips

### Run Tests in Debug Mode

```bash
PWDEBUG=1 npx playwright test
npx playwright test --headed
npx playwright test --ui
```

### Use Trace Viewer

```bash
npx playwright show-trace trace.zip
```

### Monitor Network Requests

```javascript
page.on('request', request => console.log('Request:', request.url()));
page.on('response', response => console.log('Response:', response.url(), response.status()));
```

## Getting Help

1. [Playwright Documentation](https://playwright.dev/docs/intro)
2. Review examples in `tests/` directory
3. Check [Test Development Guide](03-test-development.md)
4. Check [Configuration Guide](02-configuration.md)
