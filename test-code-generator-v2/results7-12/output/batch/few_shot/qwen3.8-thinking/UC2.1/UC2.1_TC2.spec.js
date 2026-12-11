import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { setupPrecondition, clickDownloadPdf, cancelDownload, verifyErrorMessage } from './UC2.1_TC2.functions.js';

test("UC2.1_TC2 - Download PDF con errore di conferma", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC2", "Download PDF con errore di conferma");

    await setupPrecondition(page, reporter);
    await clickDownloadPdf(page, reporter);
    await cancelDownload(page, reporter);
    await verifyErrorMessage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});