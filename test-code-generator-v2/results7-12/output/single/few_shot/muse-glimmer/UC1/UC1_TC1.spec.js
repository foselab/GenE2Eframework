import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { insertCredentials, clickLoginButton, verifySuccessfulAuthentication } from './UC1_TC1.functions.js';

test("UC1_TC1 - Login con credenziali valide", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC1", "Login con credenziali valide");

    await insertCredentials(page, reporter);
    await clickLoginButton(page, reporter);
    await verifySuccessfulAuthentication(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});