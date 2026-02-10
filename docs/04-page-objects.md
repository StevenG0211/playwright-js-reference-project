# Page Objects

This document provides guidelines for creating and maintaining page objects in the project.

## Page Object Model Overview

Page Objects encapsulate page-specific elements and actions, providing a clean interface for tests. All page objects extend the `BasePage` class, which provides common functionality.

## Creating a Page Object

### File Structure

Page objects are located in the `page-objects/` directory and follow the naming convention: `{module}-{feature}-page.js`.

Example: `example-login-page.js`

### Basic Page Object Template

```javascript
import BasePage from '../lib/basepage.js';

export class ExampleLoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.emailInputField = page.getByRole('textbox', { name: 'Email address' });
    this.passwordInputField = page.getByRole('textbox', { name: 'Password' });
    this.continueButton = page.getByRole('button', { name: 'Continue' });
  }

  async typeOnEmailInput(email) {
    await this.type(this.emailInputField, email);
  }

  async typeOnPasswordInput(password) {
    await this.type(this.passwordInputField, password);
  }

  async clickOnContinueButton() {
    await this.click(this.continueButton);
  }

  async isEmailInputVisible() {
    return await this.isElementVisible(this.emailInputField);
  }

  async isContinueButtonVisible() {
    return await this.isElementVisible(this.continueButton);
  }
}
```

## Locator Definition Patterns

Initialize locators in the constructor using Playwright's recommended locator methods:

```javascript
constructor(page) {
  super(page);

  this.emailInputField = page.getByRole('textbox', { name: 'Email address' });
  this.continueButton = page.getByRole('button', { name: 'Continue' });
  this.welcomeMessage = page.getByText('Welcome back!');
  this.usernameField = page.getByLabel('Username');
}
```

## Method Naming Conventions

### Action Methods

- `clickOn...()` - Click actions
- `typeIn...()` or `typeOn...()` - Input actions
- `select...()` - Selection actions
- `navigateTo...()` - Navigation actions
- `waitFor...()` - Wait actions

### Visibility Check Methods

- `is...Visible()` or `is...NotVisible()`

### Getter Methods

- `get...()` prefix

## BasePage Methods Reference

See [Architecture Overview](01-architecture-overview.md) for the full BasePage methods reference.

## Adding Page Objects to Fixtures

After creating a page object, add it to the fixtures in [`lib/page-object-fixtures.js`](../lib/page-object-fixtures.js):

```javascript
import { ExampleNewPage } from '../page-objects/example-new-page.js';

export const test = helperFixture.extend({
  exampleNewPage: async ({ page }, use) => {
    const exampleNewPage = new ExampleNewPage(page);
    await use(exampleNewPage);
  }
});
```

## Related Documentation

- [Architecture Overview](01-architecture-overview.md) - Understanding the project structure
- [Test Development](03-test-development.md) - Using page objects in tests
- [Configuration](02-configuration.md) - Configuration details
