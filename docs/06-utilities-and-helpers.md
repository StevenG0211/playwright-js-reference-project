# Utilities and Helpers

This document describes the utility classes and helper functions available in the project.

## AllureHelper

The `AllureHelper` provides utilities for managing Allure test reports and metadata. Located in [`lib/allure-helper.js`](../lib/allure-helper.js).

### Methods

#### `applyTestMetadata(options)`

Applies structured metadata to tests for better organization in Allure reports.

```javascript
import AllureHelper from '../lib/allure-helper.js';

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
```

#### `attachScreenShot(page)`

Attaches a full-page screenshot to the Allure report.

```javascript
import AllureHelper from '../lib/allure-helper.js';

await AllureHelper.attachScreenShot(page);
```

## Test Failure Artifact Capture

The test failure capture utility automatically collects comprehensive artifacts when tests fail. Located in [`lib/test-failure-capture.js`](../lib/test-failure-capture.js).

### Usage

```javascript
import { captureTestFailure } from '../lib/test-failure-capture.js';

test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    const error = new Error(`Test failed with status: ${testInfo.status}`);
    await captureTestFailure(page, testInfo, error);
  }
});
```

### What Gets Captured

- **Screenshot** - Full-page screenshot
- **Page Source** - HTML source code
- **Error Message** - Detailed error with stack trace
- **Current URL** - Page URL at failure

## Helper Functions

Utility functions for common operations. Located in [`lib/helper-functions.js`](../lib/helper-functions.js).

### CSV Parsing Functions

- `parseCsvLine(line)` - Parses a single CSV line
- `parseCsvContent(content)` - Parses complete CSV content into 2D array
- `assertCsvColumns(content, expectedColumns)` - Validates CSV columns

```javascript
import { parseCsvLine, parseCsvContent, assertCsvColumns } from '../lib/helper-functions.js';

const values = parseCsvLine('Name,Email,"Address, City"');
const rows = parseCsvContent(csvContent);
assertCsvColumns(csvContent, ['Name', 'Email', 'Phone']);
```

## Logger Utility

The logger utility provides structured logging using Winston. Located in [`lib/logger.js`](../lib/logger.js).

```javascript
import logger from '../lib/logger.js';

const log = logger({ filename: import.meta.url });
log.info('Test started');
log.error('Test failed', { error: err.message });
log.warn('Warning message');
log.debug('Debug information');
```

## Fixtures

### Helper Fixtures (`lib/helpers-fixtures.js`)

- **waitForPageLoad** - Waits for page to fully load
- **saveAttachments** (Auto) - Captures console logs and screenshots on failure
- **saveBrowserVersion** (Auto) - Saves browser version information

### Page Object Fixtures (`lib/page-object-fixtures.js`)

- `exampleLoginPage` - Login page instance
- `exampleDashboardPage` - Dashboard page instance

## Related Documentation

- [Architecture Overview](01-architecture-overview.md) - Understanding fixtures
- [Test Development](03-test-development.md) - Using utilities in tests
- [Reporting](07-reporting.md) - Understanding Allure reports
