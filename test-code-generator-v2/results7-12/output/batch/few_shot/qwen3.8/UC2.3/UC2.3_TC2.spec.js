import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openDashboardAndTable, sortDataByColumn, verifySortingAlternation } from './UC2.3_TC2.functions.js';

test("UC2.3_TC2 - Visualizzazione tabella dati generali con ordinamento personalizzato", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC2", "Visualizzazione tabella dati generali con ordinamento personalizzato");

    await openDashboardAndTable(page, reporter);
    await sortDataByColumn(page, reporter);
    await verifySortingAlternation(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});