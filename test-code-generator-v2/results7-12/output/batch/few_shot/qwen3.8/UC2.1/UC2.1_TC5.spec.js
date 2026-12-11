import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginToPlatform, openDashboard } from '../UC2/UC2_TC1.functions.js';

import { initiateDownload, verifyFileDownloaded, openFile } from './UC2.1_TC5.functions.js';

test("UC2.1_TC5 - Download PDF con verifica del formato del file", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC5", "Download PDF con verifica del formato del file");

    await loginToPlatform(page, null);
    await openDashboard(page, null);
    await initiateDownload(page, reporter);
    await verifyFileDownloaded(page, reporter);
    await openFile(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});