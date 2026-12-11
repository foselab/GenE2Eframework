import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openAndFillLoginForm, submitLoginForm, verifyAuthenticationSuccess } from './UC1_TC1.functions.js';

test("UC1_TC1 - Login con credenziali valide", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC1", "Login con credenziali valide");

    await openAndFillLoginForm(page, reporter);
    await submitLoginForm(page, reporter);
    await verifyAuthenticationSuccess(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});