import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAsRegisteredUser, openDashboard } from '../UC2/UC2_TC1.functions.js';

import { clickDownloadPdf, verifyFileDownloaded, openFileAndVerifyContent } from './UC2.1_TC5.functions.js';

test("UC2.1_TC5 - Download PDF con verifica del formato del file", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC5", "Download PDF con verifica del formato del file");

    await loginAsRegisteredUser(page, null);
    await openDashboard(page, null);
    await clickDownloadPdf(page, reporter);
    await verifyFileDownloaded(page, reporter);
    await openFileAndVerifyContent(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});