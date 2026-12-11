import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { ensurePreconditionUC2, clickDownloadPdfButton, confirmDownloadRequest, verifyCompletionMessage } from './UC2.1_TC1.functions.js';

test("UC2.1_TC1 - Download PDF con successo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC1", "Download PDF con successo");

    await ensurePreconditionUC2(page, reporter);
    await clickDownloadPdfButton(page, reporter);
    await confirmDownloadRequest(page, reporter);
    await verifyCompletionMessage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});