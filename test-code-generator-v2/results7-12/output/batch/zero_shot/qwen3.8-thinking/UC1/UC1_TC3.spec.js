import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_enterNewPassword, step2_confirmNewPassword, step3_verifySuccess } from './UC1_TC3.functions.js';

test('UC1_TC3 - Cambio della prima password di accesso', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC1_TC3', 'Cambio della prima password di accesso');

  await step1_enterNewPassword(page, reporter);
  await step2_confirmNewPassword(page, reporter);
  await step3_verifySuccess(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});