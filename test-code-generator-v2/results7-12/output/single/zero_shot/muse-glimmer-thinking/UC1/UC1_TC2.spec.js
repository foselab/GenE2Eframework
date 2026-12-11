import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition, step1_insertWrongCredentials, step2_clickLoginAndExpectError, step3_verifyRetryPossible } from './UC1_TC2.functions.js';

test('UC1_TC2 - Login con credenziali errate', async ({ page }) => {
  const reporter = new TestResultReporter();
  const browserName = 'chromium';
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC1_TC2', 'Login con credenziali errate');

  await precondition(page, reporter);
  await step1_insertWrongCredentials(page, reporter);
  await step2_clickLoginAndExpectError(page, reporter);
  await step3_verifyRetryPossible(page, reporter);

  reporter.onTestEnd(test, { status: 'passed' });
});