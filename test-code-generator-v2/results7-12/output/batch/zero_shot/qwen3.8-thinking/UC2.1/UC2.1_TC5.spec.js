import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_downloadPDF, step3_verifyFileDownloaded, step4_verifyFileContent } from './UC2.1_TC5.functions.js';

test('UC2.1_TC5 - Download PDF con verifica del formato del file', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2.1_TC5', 'Download PDF con verifica del formato del file');

  await step1_precondition(page, reporter);
  const downloadPath = await step2_downloadPDF(page, reporter);
  await step3_verifyFileDownloaded(page, reporter, downloadPath);
  await step4_verifyFileContent(page, reporter, downloadPath);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});