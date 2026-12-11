import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performPrecondition, clickDownloadButton, confirmDownload, verifyCompletion } from './UC2.1_TC1.functions.js';

test("UC2.1_TC1 - Download PDF con successo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC1", "Download PDF con successo");

    await performPrecondition(page, reporter);
    const download = await clickDownloadButton(page, reporter);
    await confirmDownload(page, reporter, download);
    await verifyCompletion(page, reporter, download);

    reporter.onTestEnd(test, { status: "passed" });
});