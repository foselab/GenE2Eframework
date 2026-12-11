import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_downloadAndCancel, step3_retryDownload, step4_verifySuccess } from './UC2.1_TC4.functions.js';

test('UC2.1_TC4 - Download PDF con ripetizione della richiesta', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2.1_TC4', 'Download PDF con ripetizione della richiesta');

  await step1_precondition(page, reporter);
  await step2_downloadAndCancel(page, reporter);
  const downloadPath = await step3_retryDownload(page, reporter);
  await step4_verifySuccess(page, reporter, downloadPath);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});