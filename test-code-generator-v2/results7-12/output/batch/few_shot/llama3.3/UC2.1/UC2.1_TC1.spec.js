import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { downloadPdf, confirmDownload, verifyDownloadSuccess } from './UC2.1_TC1.functions.js';

test("UC2.1_TC1 - Download PDF con successo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC1", "Download PDF con successo");

    await downloadPdf(page, reporter);
    await confirmDownload(page, reporter);
    await verifyDownloadSuccess(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});