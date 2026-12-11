import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { changeFirstPassword, verifyNewPassword, verifySuccessMessageAfterChange } from './UC1_TC3.functions.js';

test("UC1_TC3 - Cambio della prima password di accesso", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC3", "Cambio della prima password di accesso");

    await changeFirstPassword(page, reporter);
    await verifyNewPassword(page, reporter);
    await verifySuccessMessageAfterChange(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});