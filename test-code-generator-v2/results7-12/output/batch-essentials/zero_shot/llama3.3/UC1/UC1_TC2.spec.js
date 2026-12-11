import { test, expect } from '@playwright/test';

import { loginWithInvalidCredentials, verifyLoginError } from './UC1_TC2.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC1_TC2: Login con credenziali errate', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC1_TC2', 'Login con credenziali errate');
  await loginWithInvalidCredentials(page, reporter);
  await verifyLoginError(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});