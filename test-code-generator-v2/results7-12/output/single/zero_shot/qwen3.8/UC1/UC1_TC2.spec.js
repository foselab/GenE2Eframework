import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { enterInvalidCredentials, clickLoginButton, verifyErrorMessage, verifyRetryPossibility } from './UC1_TC2.functions.js';

test.describe('UC1_TC2: Login con credenziali errate', () => {
  test('Login con credenziali errate', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC2", "Login con credenziali errate");

    await enterInvalidCredentials(page, reporter);
    await clickLoginButton(page, reporter);
    await verifyErrorMessage(page, reporter);
    await verifyRetryPossibility(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});