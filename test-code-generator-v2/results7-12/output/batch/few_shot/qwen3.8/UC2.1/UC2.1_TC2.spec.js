import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginToPlatform, openDashboard } from '../UC2/UC2_TC1.functions.js';

import { initiateDownload, cancelDownload, verifyError } from './UC2.1_TC2.functions.js';

test("UC2.1_TC2 - Download PDF con errore di conferma", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC2", "Download PDF con errore di conferma");

    await loginToPlatform(page, null);
    await openDashboard(page, null);
    await initiateDownload(page, reporter);
    await cancelDownload(page, reporter);
    await verifyError(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});