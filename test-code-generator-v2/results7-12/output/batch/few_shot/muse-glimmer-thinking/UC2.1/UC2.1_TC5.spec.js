import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { ensurePrecondition, clickDownloadButton, verifyFileDownloaded, openFileToVerifyContent } from './UC2.1_TC5.functions.js';

test("UC2.1_TC5 - Download PDF con verifica del formato del file", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC5", "Download PDF con verifica del formato del file");
    await ensurePrecondition(page, reporter);
    await clickDownloadButton(page, reporter);
    await verifyFileDownloaded(page, reporter);
    await openFileToVerifyContent(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});