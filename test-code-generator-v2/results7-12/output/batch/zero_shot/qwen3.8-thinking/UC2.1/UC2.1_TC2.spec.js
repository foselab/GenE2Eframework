import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_downloadAndCancel, step3_verifyError } from './UC2.1_TC2.functions.js';

test('UC2.1_TC2 - Download PDF con errore di conferma', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2.1_TC2', 'Download PDF con errore di conferma');

  await step1_precondition(page, reporter);
  await step2_downloadAndCancel(page, reporter);
  await step3_verifyError(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});