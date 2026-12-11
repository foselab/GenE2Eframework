import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_enterInvalidPassword, step2_confirmPassword, step3_verifyErrorAndRetry } from './UC1_TC5.functions.js';

test('UC1_TC5 - Inserimento di caratteri non ammessi nella password', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC1_TC5', 'Inserimento di caratteri non ammessi nella password');

  await step1_enterInvalidPassword(page, reporter);
  await step2_confirmPassword(page, reporter);
  await step3_verifyErrorAndRetry(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});