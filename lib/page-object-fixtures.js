import { test as helperFixture } from './helpers-fixtures.js';
import { ExampleLoginPage } from '../page-objects/example-login-page.js';
import { ExampleDashboardPage } from '../page-objects/example-dashboard-page.js';

export const test = helperFixture.extend({
  exampleLoginPage: async ({ page }, use) => {
    const exampleLoginPage = new ExampleLoginPage(page);
    await use(exampleLoginPage);
  },
  exampleDashboardPage: async ({ page }, use) => {
    const exampleDashboardPage = new ExampleDashboardPage(page);
    await use(exampleDashboardPage);
  }
});

export const expect = test.expect;
