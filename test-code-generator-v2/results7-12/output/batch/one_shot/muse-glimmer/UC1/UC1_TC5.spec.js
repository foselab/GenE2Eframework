import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { insertInvalidCharsPassword, confirmInvalidPassword, verifyPasswordCorrection } from './UC1_TC5.functions.js';

test("UC1_TC5 - Inserimento di caratteri non ammessi nella password", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC5", "Inserimento di caratteri non ammessi nella password");
    await insertInvalidCharsPassword(page, reporter);
    await confirmInvalidPassword(page, reporter);
    await verifyPasswordCorrection(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});