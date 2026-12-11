import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performInvalidLogin } from './UC1_TC2.functions.js';

test.describe('UC1_TC2: Login con credenziali errate', () => {
  test('Login con credenziali errate', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC2", "Login con credenziali errate");

    await performInvalidLogin(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});