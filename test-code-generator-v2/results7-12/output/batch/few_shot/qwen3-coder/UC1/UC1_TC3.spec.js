import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performFirstTimeLogin, confirmNewPassword, verifyAuthenticationSuccess } from './UC1_TC3.functions.js';

test("UC1_TC3 - Cambio della prima password di accesso", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC3", "Cambio della prima password di accesso");

    await performFirstTimeLogin(page, reporter);
    await confirmNewPassword(page, reporter);
    await verifyAuthenticationSuccess(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});