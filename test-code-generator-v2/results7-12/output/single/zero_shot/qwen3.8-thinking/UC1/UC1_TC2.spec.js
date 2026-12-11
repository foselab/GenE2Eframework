import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  step1_enterWrongCredentials,
  step2_clickLoginAndAssertError,
  step3_verifyRetryPossible
} from './UC1_TC2.functions.js';

test('UC1_TC2 - Login con credenziali errate', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC1_TC2', 'Login con credenziali errate');

  await step1_enterWrongCredentials(page, reporter);
  await step2_clickLoginAndAssertError(page, reporter);
  await step3_verifyRetryPossible(page, reporter);

  reporter.onTestEnd(test, { status: 'passed' });
});