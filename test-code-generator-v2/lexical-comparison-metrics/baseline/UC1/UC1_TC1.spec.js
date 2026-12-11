import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { enterCredentials, submitLogin, verifyAuthenticatedSession } from './UC1_TC1.functions.js';

test.describe('UC1_TC1: Login con credenziali valide', () => {
  test('Login con credenziali valide', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC1", "Login con credenziali valide");

    await enterCredentials(page, reporter);
    await submitLogin(page, reporter);
    await verifyAuthenticatedSession(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});
