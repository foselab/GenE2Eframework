import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_leaveUsernameEmpty, step2_clickLogin, step3_verifyErrorAndRetry } from './UC1_TC4.functions.js';

test('UC1_TC4 - Tentativo di login con campo username vuoto', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC1_TC4', 'Tentativo di login con campo username vuoto');

  await step1_leaveUsernameEmpty(page, reporter);
  await step2_clickLogin(page, reporter);
  await step3_verifyErrorAndRetry(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});