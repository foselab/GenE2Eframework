import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenDashboard, verifyDashboardOpened } from './UC2_TC1.functions.js';

test("UC2_TC1 - Apertura della dashboard con utente autorizzato", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2_TC1", "Apertura della dashboard con utente autorizzato");

    await loginAndOpenDashboard(page, reporter);
    await verifyDashboardOpened(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});