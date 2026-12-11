import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { downloadPdfWithError, cancelDownload, verifyDownloadError } from './UC2.1_TC2.functions.js';

test("UC2.1_TC2 - Download PDF con errore di conferma", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC2", "Download PDF con errore di conferma");

    await downloadPdfWithError(page, reporter);
    await cancelDownload(page, reporter);
    await verifyDownloadError(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});