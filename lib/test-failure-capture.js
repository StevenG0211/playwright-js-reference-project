import * as allure from 'allure-js-commons';
import logger from './logger.js';

function stripAnsiCodes(str) {
  return str.replace(/\x1B\[\d+m/g, '');
}

export async function captureTestFailure(page, testInfo, error) {
  const log = logger({ filename: import.meta.url });

  log.error('Capturing test failure artifacts', {
    testTitle: testInfo.title,
    status: testInfo.status,
    url: page.url(),
    retry: testInfo.retry,
    duration: testInfo.duration,
    error: error.message
  });

  const timeTimestamp = new Date()
    .toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
    .replace(/:/g, '_');

  const dateTimestamp = new Date()
    .toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    })
    .replace(/\//g, '_');

  const testTitle = testInfo.title.toString().replace(/[\s–]/g, '_');

  try {
    const screenshotName = `failure_screenshot_${timeTimestamp}_${dateTimestamp}_${testTitle}.png`;
    const screenshot = await page.screenshot({ fullPage: true });
    await allure.attachment(screenshotName, screenshot, 'image/png');

    const sourceCodeName = `failure_src_code_${timeTimestamp}_${dateTimestamp}_${testTitle}.html`;
    const pageSource = await page.content();
    await allure.attachment(sourceCodeName, pageSource, 'text/html');

    const errorName = `failure_error_msg_${timeTimestamp}_${dateTimestamp}_${testTitle}.txt`;

    const detailedError = testInfo.error || error;
    let errorLog = '';

    if (detailedError) {
      const cleanMessage = stripAnsiCodes(detailedError.message);
      const cleanStack = detailedError.stack ? stripAnsiCodes(detailedError.stack) : '';

      errorLog = `Error: ${cleanMessage}\n\nStack Trace:\n${cleanStack}`;

      if (detailedError.cause) {
        const cleanCause = stripAnsiCodes(detailedError.cause.toString());
        errorLog += `\n\nRoot cause:\n${cleanCause}`;
      }
    } else {
      errorLog = `Error message: ${stripAnsiCodes(error.message)}\n\nStack Trace:\n${stripAnsiCodes(error.stack || '')}`;
    }

    await allure.attachment(errorName, errorLog, 'text/plain');

    const currentUrlFilename = `failure_current_url_${timeTimestamp}_${dateTimestamp}_${testTitle}.txt`;
    const currentUrlContent = page.url();
    await allure.attachment(currentUrlFilename, currentUrlContent, 'text/plain');

    log.info('Test failure artifacts captured successfully', {
      testTitle: testInfo.title,
      artifacts: ['screenshot', 'page_source', 'error_message', 'current_url']
    });
  } catch (captureError) {
    log.error('Failed to capture error artifacts', {
      testTitle: testInfo.title,
      error: captureError instanceof Error ? captureError.message : 'Unknown error'
    });
  }
}
