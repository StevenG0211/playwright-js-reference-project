# Multi-Browser Setup for Parallel Execution

This guide explains how to set up and use multiple browsers for parallel test execution.

## Overview

The framework supports running tests across multiple browsers simultaneously:

- **Chromium** (Chrome)
- **Microsoft Edge**
- **Firefox**
- **WebKit** (Safari)

## Installing Browsers

### Install All Browsers (Recommended)

```bash
npx playwright install chromium msedge firefox webkit --with-deps
```

### Install Individual Browsers

```bash
npx playwright install chromium --with-deps
npx playwright install msedge --with-deps
npx playwright install firefox --with-deps
npx playwright install webkit --with-deps
```

## Running Tests Across Browsers

### Parallel Execution (All Browsers)

```bash
npx playwright test
npx playwright test --workers=4
```

### Single Browser Execution

```bash
npm run test:smoke-chrome
npm run test:smoke-edge
npm run test:smoke-firefox
npm run test:smoke-safari

# Or via CLI
npx playwright test --project=chromium
```

## Configuration

Browser projects are configured in `playwright.config.js`:

```javascript
projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  { name: 'msedge', use: { ...devices['Desktop Edge'] } }
]
```

## Benefits

1. **Faster execution** - Parallel runs reduce total time
2. **Cross-browser coverage** - Verify app works across engines
3. **Early bug detection** - Catch browser-specific issues
4. **Flexible execution** - Run all or specific browsers

## Best Practices

1. Install all browsers during setup
2. Use appropriate worker count (4 locally, 1 in CI)
3. Monitor resource usage
4. Tag tests for browser-specific runs if needed

## Troubleshooting

### Browser Not Installed Error

```bash
npx playwright install --with-deps
```

### Out of Memory Errors

- Reduce workers in config
- Run browsers sequentially

### Slow Test Execution

- Verify `fullyParallel: true`
- Check worker count
- Ensure resource constraints are adequate

## Quick Start

```bash
npx playwright install chromium msedge firefox webkit --with-deps
npx playwright test
```
