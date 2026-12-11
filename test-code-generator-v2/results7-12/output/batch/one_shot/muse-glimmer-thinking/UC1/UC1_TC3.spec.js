import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { insertNewPassword, confirmNewPassword, verifySuccessAfterPasswordChange } from './UC1_TC3.functions.js';

test("UC1_TC3 - Cambio della prima password di accesso", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC3", "Cambio della prima password di accesso");
    await insertNewPassword(page, reporter);
    await confirmNewPassword(page, reporter);
    await verifySuccessAfterPasswordChange(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});