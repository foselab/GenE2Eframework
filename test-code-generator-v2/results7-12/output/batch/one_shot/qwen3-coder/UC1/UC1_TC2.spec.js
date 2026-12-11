import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performInvalidLogin, clickLoginButton, checkErrorMessage } from './UC1_TC2.functions.js';

test("UC1_TC2 - Login con credenziali errate", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC2", "Login con credenziali errate");

    await performInvalidLogin(page, reporter);
    await clickLoginButton(page, reporter);
    await checkErrorMessage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});