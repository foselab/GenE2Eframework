import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLoginWithEmptyUsername, checkEmptyUsernameError, verifyRetryOption } from './UC1_TC4.functions.js';

test("UC1_TC4 - Tentativo di login con campo username vuoto", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC4", "Tentativo di login con campo username vuoto");

    await performLoginWithEmptyUsername(page, reporter);
    await checkEmptyUsernameError(page, reporter);
    await verifyRetryOption(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});