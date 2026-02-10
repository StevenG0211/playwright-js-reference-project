import BasePage from '../lib/basepage.js';

export class ExampleLoginPage extends BasePage {
  constructor(page) {
    super(page);

    this.loginButton = page.getByRole('button', { name: 'Log In' });
    this.emailInput = page.getByRole('textbox', { name: /email/i });
    this.passwordInput = page.getByRole('textbox', { name: /password/i });
    this.submitButton = page.getByRole('button', { name: /submit|sign in|log in/i });
    this.forgotPasswordLink = page.getByRole('link', { name: /forgot password/i });
    this.errorMessage = page.getByText(/invalid|error|incorrect/i);
    this.successMessage = page.getByText(/success|welcome|logged in/i);
    this.rememberMeCheckbox = page.getByRole('checkbox', { name: /remember me/i });
    this.signUpLink = page.getByRole('link', { name: /sign up|register/i });
  }

  async navigateToLogin() {
    await this.page.goto('/login');
    await this.page.waitForLoadState('networkidle');
  }

  async enterEmail(email) {
    await this.type(this.emailInput, email);
  }

  async enterPassword(password) {
    await this.type(this.passwordInput, password);
  }

  async clickSubmit() {
    await this.click(this.submitButton);
  }

  async login(email, password) {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickSubmit();
  }

  async clickForgotPassword() {
    await this.click(this.forgotPasswordLink);
  }

  async isErrorMessageVisible() {
    return await this.isElementVisible(this.errorMessage);
  }

  async isSuccessMessageVisible() {
    return await this.isElementVisible(this.successMessage);
  }

  async getErrorMessage() {
    return await this.getText(this.errorMessage);
  }

  async isEmailInputVisible() {
    return await this.isElementVisible(this.emailInput);
  }

  async isPasswordInputVisible() {
    return await this.isElementVisible(this.passwordInput);
  }

  async waitForLoginPage() {
    await this.waitForElementToBeVisible(this.emailInput);
    await this.waitForElementToBeVisible(this.passwordInput);
  }

  async waitForSuccessfulLogin(expectedPath = '/dashboard') {
    await this.waitForURLContains(expectedPath);
  }
}
