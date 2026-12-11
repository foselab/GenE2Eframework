import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { executePrecondition, startPdfDownload, confirmDownloadStarted, verifyDownloadCompletion } from './UC2.1_TC1.functions.js';

test("UC2.1_TC1 - Download PDF con successo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC1", "Download PDF con successo");

    await executePrecondition(page, reporter);
    const download = await startPdfDownload(page, reporter);
    await confirmDownloadStarted(page, reporter, download);
    await verifyDownloadCompletion(page, reporter, download);

    reporter.onTestEnd(test, { status: "passed" });
});