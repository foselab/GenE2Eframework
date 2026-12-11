import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition, verifyHomePageVisible, openDashboardFromMenu } from './UC2_TC1.functions.js';

test("UC2_TC1 - Apertura della dashboard con utente autorizzato", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2_TC1", "Apertura della dashboard con utente autorizzato");
    await loginPrecondition(page, reporter);
    await verifyHomePageVisible(page, reporter);
    await openDashboardFromMenu(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});