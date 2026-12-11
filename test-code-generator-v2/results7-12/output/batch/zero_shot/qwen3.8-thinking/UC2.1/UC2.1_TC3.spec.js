import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_downloadWithoutConfirm, step3_verifyError } from './UC2.1_TC3.functions.js';

test('UC2.1_TC3 - Download PDF senza conferma', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2.1_TC3', 'Download PDF senza conferma');

  await step1_precondition(page, reporter);
  await step2_downloadWithoutConfirm(page, reporter);
  await step3_verifyError(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});