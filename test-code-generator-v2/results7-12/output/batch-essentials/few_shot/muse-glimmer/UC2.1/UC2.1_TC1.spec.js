import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC2, clickDownloadPdf, confirmDownloadRequest, verifySuccessMessage } from './UC2.1_TC1.functions.js';

test("UC2.1_TC1 - Download PDF con successo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC1", "Download PDF con successo");
    await preconditionUC2(page, reporter);
    await clickDownloadPdf(page, reporter);
    await confirmDownloadRequest(page, reporter);
    await verifySuccessMessage(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});