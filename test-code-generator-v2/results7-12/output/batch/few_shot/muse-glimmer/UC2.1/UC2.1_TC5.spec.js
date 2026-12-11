import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC2, clickDownloadPdf, verifyFileDownloaded, openFileAndCheckContent } from './UC2.1_TC5.functions.js';

test("UC2.1_TC5 - Download PDF con verifica del formato del file", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC5", "Download PDF con verifica del formato del file");
    await preconditionUC2(page, reporter);
    await clickDownloadPdf(page, reporter);
    await verifyFileDownloaded(page, reporter);
    await openFileAndCheckContent(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});