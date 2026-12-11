import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToDashboard, openDashboardAndScrollToTable, verifyPaginationAndElements } from './UC2.3_TC1.functions.js';

test("UC2.3_TC1 - Visualizzazione tabella dati generali con impostazioni predefinite", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC1", "Visualizzazione tabella dati generali con impostazioni predefinite");

    await navigateToDashboard(page, reporter);
    await openDashboardAndScrollToTable(page, reporter);
    await verifyPaginationAndElements(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});