import * as allure from 'allure-js-commons';
import { ContentType } from 'allure-js-commons';

class AllureHelper {
  async attachScreenShot(page) {
    try {
      const buf = await page.screenshot({ fullPage: true });
      await allure.attachment('Screenshot', buf, ContentType.PNG);
    } catch (error) {
      console.error('Failed to attach screenshot:', error);
    }
  }

  async applyTestMetadata(options) {
    if (options.displayName) {
      await allure.displayName(options.displayName);
    }

    if (options.owner) {
      await allure.owner(options.owner);
    }

    if (options.tags?.length) {
      await allure.tags(...options.tags);
    }

    if (options.severity) {
      await allure.severity(options.severity);
    }

    if (options.epic) {
      await allure.epic(options.epic);
    }

    if (options.feature) {
      await allure.feature(options.feature);
    }

    if (options.story) {
      await allure.story(options.story);
    }

    if (options.parentSuite) {
      await allure.parentSuite(options.parentSuite);
    }

    if (options.suite) {
      await allure.suite(options.suite);
    }

    if (options.subSuite) {
      await allure.subSuite(options.subSuite);
    }
  }
}

export default new AllureHelper();
