import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { enterInvalidPasswordChars, confirmPasswordAndExpectError, verifyCorrectionPossibility } from './UC1_TC5.functions.js';

test("UC1_TC5 - Inserimento di caratteri non ammessi nella password", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC5", "Inserimento di caratteri non ammessi nella password");

    await enterInvalidPasswordChars(page, reporter);
    await confirmPasswordAndExpectError(page, reporter);
    await verifyCorrectionPossibility(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});