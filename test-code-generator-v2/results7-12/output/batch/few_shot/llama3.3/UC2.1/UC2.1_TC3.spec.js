import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { downloadPdfWithoutConfirmation, verifyDownloadNotStarted } from './UC2.1_TC3.functions.js';

test("UC2.1_TC3 - Download PDF senza conferma", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC3", "Download PDF senza conferma");

    await downloadPdfWithoutConfirmation(page, reporter);
    await verifyDownloadNotStarted(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});