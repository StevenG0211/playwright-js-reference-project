import { expect } from '@playwright/test';

export default class BasePage {
  constructor(page) {
    this.page = page;
  }

  get defaultTimeout() {
    return 15000;
  }

  async waitForElementToBeVisible(locator, timeout) {
    const effectiveTimeout = timeout ?? this.defaultTimeout;
    await locator.waitFor({ state: 'visible', timeout: effectiveTimeout });
  }

  async waitForElementToBeHidden(locator, timeout) {
    const effectiveTimeout = timeout ?? this.defaultTimeout;
    await locator.waitFor({ state: 'hidden', timeout: effectiveTimeout });
  }

  async isElementVisible(locator, timeout) {
    const effectiveTimeout = timeout ?? this.defaultTimeout;
    try {
      await locator.waitFor({ state: 'visible', timeout: effectiveTimeout });
      return true;
    } catch {
      return false;
    }
  }

  async isElementNotVisible(locator, timeout) {
    const effectiveTimeout = timeout ?? this.defaultTimeout;
    try {
      await locator.waitFor({ state: 'hidden', timeout: effectiveTimeout });
      return true;
    } catch {
      return false;
    }
  }

  async isElementEnabled(locator, timeout) {
    const effectiveTimeout = timeout ?? this.defaultTimeout;
    return await locator.isEnabled({ timeout: effectiveTimeout });
  }

  async click(locator, waitForPageLoad = false) {
    await locator.focus();
    await locator.click();
    if (waitForPageLoad) {
      await this.page.waitForLoadState('networkidle');
    }
  }

  async type(locator, text, waitForPageLoad = false) {
    await locator.focus();
    await locator.fill('');
    await locator.fill(text);
    if (waitForPageLoad) {
      await locator.press('Tab');
      await this.page.waitForLoadState('networkidle');
    }
  }

  async getText(locator) {
    await locator.waitFor({ state: 'visible', timeout: this.defaultTimeout });
    return await locator.innerText();
  }

  async getAttribute(locator, attribute) {
    await locator.waitFor({ state: 'attached', timeout: this.defaultTimeout });
    return await locator.getAttribute(attribute);
  }

  async waitForURLContains(substring, timeout) {
    const effectiveTimeout = timeout ?? 10000;
    await this.page.waitForURL(url => url.toString().includes(substring), { timeout: effectiveTimeout });
  }

  async waitForSelectorWithRetry(selector, timeout) {
    const effectiveTimeout = timeout ?? this.defaultTimeout;
    const locator = this.page.locator(selector);
    await locator.waitFor({ state: 'visible', timeout: effectiveTimeout });
    return locator;
  }

  async selectOption(locator, value) {
    await locator.waitFor({ state: 'visible', timeout: this.defaultTimeout });
    await locator.selectOption({ value });
  }

  async hover(locator) {
    await locator.waitFor({ state: 'visible', timeout: this.defaultTimeout });
    await locator.hover();
  }

  async pressKey(locator, key) {
    await locator.waitFor({ state: 'visible', timeout: this.defaultTimeout });
    await locator.press(key);
  }

  async uploadFile(locator, filePath) {
    await locator.setInputFiles(filePath);
  }

  getFrameLocator(selector) {
    return this.page.frameLocator(selector);
  }

  async assertElementText(locator, expectedText) {
    await expect(locator).toHaveText(expectedText, { timeout: this.defaultTimeout });
  }
}
