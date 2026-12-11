import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openDashboardPageAndTable, verifySorting, verifyMultiSorting } from './UC2.3_TC2.functions.js';

test("UC2.3_TC2 - Visualizzazione tabella dati generali con ordinamento personalizzato", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC2", "Visualizzazione tabella dati generali con ordinamento personalizzato");

    await openDashboardPageAndTable(page, reporter);
    await verifySorting(page, reporter);
    await verifyMultiSorting(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});