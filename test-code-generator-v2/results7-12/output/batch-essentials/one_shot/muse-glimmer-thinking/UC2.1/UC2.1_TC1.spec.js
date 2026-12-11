import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { setupPreconditionUC2, ensureDownloadButtonVisible, startDownloadAndConfirm, verifySuccessMessage } from './UC2.1_TC1.functions.js';

test("UC2.1_TC1 - Download PDF con successo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC1", "Download PDF con successo");
    await setupPreconditionUC2(page, reporter);
    await ensureDownloadButtonVisible(page, reporter);
    await startDownloadAndConfirm(page, reporter);
    await verifySuccessMessage(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});