import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { leaveUsernameEmpty, clickLoginAndExpectError, verifyCorrectionPossibility } from './UC1_TC4.functions.js';

test("UC1_TC4 - Tentativo di login con campo username vuoto", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC4", "Tentativo di login con campo username vuoto");

    await leaveUsernameEmpty(page, reporter);
    await clickLoginAndExpectError(page, reporter);
    await verifyCorrectionPossibility(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});