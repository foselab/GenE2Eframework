import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginToPlatform, openDashboard } from '../UC2/UC2_TC1.functions.js';

import { cancelFirstAttempt, retryDownload, verifySuccess } from './UC2.1_TC4.functions.js';

test("UC2.1_TC4 - Download PDF con ripetizione della richiesta", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC4", "Download PDF con ripetizione della richiesta");

    await loginToPlatform(page, null);
    await openDashboard(page, null);
    await cancelFirstAttempt(page, reporter);
    await retryDownload(page, reporter);
    await verifySuccess(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});