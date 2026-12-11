import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { downloadPdf, verifyDownloadCompletion, checkSuccessMessage } from './UC2.1_TC1.functions.js';

import { loginWithValidCredentials, openDashboard } from '../UC2/UC2_TC1.functions.js';

test("UC2.1_TC1 - Download PDF con successo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC1", "Download PDF con successo");

    await loginWithValidCredentials(page, null);
    await openDashboard(page, reporter);
    await downloadPdf(page, reporter);
    await verifyDownloadCompletion(page, reporter);
    await checkSuccessMessage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});