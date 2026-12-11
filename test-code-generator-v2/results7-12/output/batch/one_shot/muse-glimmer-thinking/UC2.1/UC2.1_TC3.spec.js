import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { setupPreconditionUC2, clickDownloadWithoutConfirm, verifyConfirmationRequestMessage } from './UC2.1_TC3.functions.js';

test("UC2.1_TC3 - Download PDF senza conferma", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC3", "Download PDF senza conferma");
    await setupPreconditionUC2(page, reporter);
    await clickDownloadWithoutConfirm(page, reporter);
    await verifyConfirmationRequestMessage(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});