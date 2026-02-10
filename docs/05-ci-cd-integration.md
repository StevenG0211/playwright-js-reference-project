# CI/CD Integration

This document explains the CI/CD pipeline configuration and GitHub Actions workflow.

## GitHub Actions Workflow

The project uses GitHub Actions for continuous integration. The workflow file is located at [`.github/workflows/github-actions-run.yml`](../.github/workflows/github-actions-run.yml).

## Workflow Overview

The workflow supports both manual triggers and scheduled runs (optional):

- **Manual trigger**: Run tests on-demand with custom parameters via GitHub Actions UI
- **Scheduled runs**: Automatic execution at specified intervals (disabled by default)

### Workflow Triggers

```yaml
on:
  workflow_dispatch:
    inputs:
      branch:
        description: 'Branch to run tests on'
        required: true
        default: 'main'
        type: string
      test_case:
        description: 'Test case file to run (e.g. login.spec.js). Leave empty to run all tests'
        required: false
        type: string
```

### Enabling Scheduled Test Execution

To enable automated scheduled test runs:

1. Open `.github/workflows/github-actions-run.yml`
2. Uncomment the `schedule` section
3. Adjust the cron expression to your desired schedule

**Cron Syntax:** `"minute hour day-of-month month day-of-week"`

**Examples:**
- `"0 3 * * *"` - Every day at 3:00 AM UTC
- `"0 */6 * * *"` - Every 6 hours
- `"0 9 * * 1-5"` - Every weekday at 9:00 AM UTC

## Workflow Steps

1. **Checkout Code** - Uses specified branch
2. **Setup Node.js** - LTS version
3. **Install Dependencies** - `npm i --include=dev`
4. **Install Playwright Browsers** - Chromium (or all browsers for full parallel execution)
5. **Run Tests** - `npm run test:smoke-chrome`
6. **Upload Allure Results** - Artifacts retained for 30 days

## Environment Secrets

The workflow requires the following GitHub Secrets:

- `BASE_URL` - Application URL
- `TEST_USER_EMAIL` - Test user email
- `TEST_USER_PASSWORD` - Test user password

### Setting Up Secrets

1. Go to your GitHub repository
2. Navigate to **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret**
4. Add each secret with its corresponding value

## Related Documentation

- [Configuration](02-configuration.md) - Configuration details
- [Reporting](07-reporting.md) - Understanding test reports
- [Project Setup](08-project-setup.md) - Local setup instructions
