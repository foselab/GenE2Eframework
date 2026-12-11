import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAsRegisteredUser, openDashboard } from '../UC2/UC2_TC1.functions.js';

import { clickDownloadWithoutConfirm, verifyConfirmationMessage } from './UC2.1_TC3.functions.js';

test("UC2.1_TC3 - Download PDF senza conferma", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC3", "Download PDF senza conferma");

    await loginAsRegisteredUser(page, null);
    await openDashboard(page, null);
    await clickDownloadWithoutConfirm(page, reporter);
    await verifyConfirmationMessage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});