import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_downloadPDF, step3_verifySuccess } from './UC2.1_TC1.functions.js';

test('UC2.1_TC1 - Download PDF con successo', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2.1_TC1', 'Download PDF con successo');

  await step1_precondition(page, reporter);
  const downloadPath = await step2_downloadPDF(page, reporter);
  await step3_verifySuccess(page, reporter, downloadPath);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});