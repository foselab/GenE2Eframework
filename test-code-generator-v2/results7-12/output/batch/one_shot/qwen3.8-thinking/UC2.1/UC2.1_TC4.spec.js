import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openDashboardAndVerifyDownloadButton, clickDownloadAndCancelFirstAttempt, repeatDownloadRequest, verifySuccessMessage } from './UC2.1_TC4.functions.js';

test('UC2.1_TC4 - Download PDF con ripetizione della richiesta', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC2.1_TC4', 'Download PDF con ripetizione della richiesta');

    await openDashboardAndVerifyDownloadButton(page, reporter);
    await clickDownloadAndCancelFirstAttempt(page, reporter);
    await repeatDownloadRequest(page, reporter);
    await verifySuccessMessage(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});