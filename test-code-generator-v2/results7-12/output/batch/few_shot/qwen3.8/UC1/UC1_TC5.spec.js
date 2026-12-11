import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { enterInvalidPassword, confirmPasswordAndExpectError, verifyRetryPossibility } from './UC1_TC5.functions.js';

test("UC1_TC5 - Inserimento di caratteri non ammessi nella password", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC5", "Inserimento di caratteri non ammessi nella password");

    await enterInvalidPassword(page, reporter);
    await confirmPasswordAndExpectError(page, reporter);
    await verifyRetryPossibility(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});