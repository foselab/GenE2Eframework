import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToDashboard, openDashboardAndScrollToTable, sortTableByRegion, verifySortingAlternation } from './UC2.3_TC2.functions.js';

test("UC2.3_TC2 - Visualizzazione tabella dati generali con ordinamento personalizzato", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC2", "Visualizzazione tabella dati generali con ordinamento personalizzato");

    await navigateToDashboard(page, reporter);
    await openDashboardAndScrollToTable(page, reporter);
    await sortTableByRegion(page, reporter);
    await verifySortingAlternation(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});