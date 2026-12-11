import { test, expect } from '@playwright/test';

import { loginWithValidCredentials, verifyLoginSuccess } from './UC1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC1_TC1: Login con credenziali valide', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase("UC1_TC1", "Login con credenziali valide");

  await loginWithValidCredentials(page, reporter);
  await verifyLoginSuccess(page, reporter);

  reporter.onTestEnd(test, { status: "passed" });
});