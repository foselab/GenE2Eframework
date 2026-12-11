import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin, clickLoginButton, checkSuccessMessage } from './UC1_TC1.functions.js';

test("UC1_TC1 - Login con credenziali valide", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC1", "Login con credenziali valide");

    await performLogin(page, reporter);
    await clickLoginButton(page, reporter);
    await checkSuccessMessage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});