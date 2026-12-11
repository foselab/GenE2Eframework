import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { insertWrongCredentials, clickLogin, verifyRetryPossibility } from './UC1_TC2.functions.js';

test('UC1_TC2 - Login con credenziali errate', async ({ page }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName('chromium');
  reporter.setTestCase('UC1_TC2', 'Login con credenziali errate');
  
  await insertWrongCredentials(page, reporter);
  await clickLogin(page, reporter);
  await verifyRetryPossibility(page, reporter);
  
  reporter.onTestEnd(test, { status: 'passed' });
});