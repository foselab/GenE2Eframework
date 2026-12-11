import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { clickDownloadPDF, verifyFileDownloaded, openAndVerifyFile } from './UC2.1_TC5.functions.js';

test("UC2.1_TC5 - Download PDF con verifica del formato del file", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC5", "Download PDF con verifica del formato del file");

    await clickDownloadPDF(page, reporter);
    await verifyFileDownloaded(page, reporter);
    await openAndVerifyFile(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});