import { defineConfig, devices } from '@playwright/test';
import { Status } from 'allure-js-commons';
import dotenv from 'dotenv';
import os from 'node:os';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
  globalSetup: './global-setup.js',
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  reporter: [
    ['list'],
    ['html'],
    [
      'allure-playwright',
      {
        detail: false,
        resultsDir: 'allure-results',
        categories: [
          {
            name: 'Failed Tests',
            matchedStatuses: [Status.FAILED, Status.BROKEN]
          },
          {
            name: 'Running Tests',
            matchedStatuses: [Status.PASSED]
          },
          {
            name: 'Skipped Tests',
            matchedStatuses: [Status.SKIPPED]
          }
        ],
        environmentInfo: {
          os_platform: os.platform(),
          os_release: os.release(),
          os_version: os.version(),
          node_version: process.version
        }
      }
    ]
  ],

  timeout: 1000 * 60 * 5,

  use: {
    baseURL: process.env.BASE_URL || 'https://example.com',
    launchOptions: {
      slowMo: 100
    },
    headless: true,
    actionTimeout: 1000 * 60,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    permissions: ['notifications'],
    navigationTimeout: 1000 * 60,
    testIdAttribute: process.env.TEST_ID_ATTRIBUTE || 'data-testid',
    timezoneId: process.env.TIMEZONE || 'America/New_York',
    viewport: { width: 1280, height: 720 }
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: ['--start-maximized']
        }
      }
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        launchOptions: {
          args: ['--start-maximized']
        }
      }
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari']
      }
    },
    {
      name: 'msedge',
      use: {
        ...devices['Desktop Edge'],
        channel: 'msedge',
        launchOptions: {
          args: ['--start-maximized']
        }
      }
    }
  ],

  expect: {
    timeout: 1000 * 60
  }
});
