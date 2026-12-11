import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { clickDownloadPDFWithoutConfirm, verifyConfirmMessage } from './UC2.1_TC3.functions.js';

test("UC2.1_TC3 - Download PDF senza conferma", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC3", "Download PDF senza conferma");

    await clickDownloadPDFWithoutConfirm(page, reporter);
    await verifyConfirmMessage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});