import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_fillWrongCredentials, step2_clickLogin, step3_verifyErrorAndRetry } from './UC1_TC2.functions.js';

test('UC1_TC2 - Login con credenziali errate', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC1_TC2', 'Login con credenziali errate');

  await step1_fillWrongCredentials(page, reporter);
  await step2_clickLogin(page, reporter);
  await step3_verifyErrorAndRetry(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});