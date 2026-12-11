import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { uc2Precondition, clickDownloadWithoutConfirm, verifyConfirmationError } from './UC2.1_TC3.functions.js';

test("UC2.1_TC3 - Download PDF senza conferma", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC3", "Download PDF senza conferma");
    await uc2Precondition(page, reporter);
    await clickDownloadWithoutConfirm(page, reporter);
    await verifyConfirmationError(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});