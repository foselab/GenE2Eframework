import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC2, openDashboardAndTable, sortMultipleColumns, verifyMultiSortToggle } from './UC2.3_TC5.functions.js';

test("UC2.3_TC5 - Visualizzazione tabella dati generali con ordinamento su più colonne", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC5", "Visualizzazione tabella dati generali con ordinamento su più colonne");
    await preconditionUC2(page, reporter);
    await openDashboardAndTable(page, reporter);
    await sortMultipleColumns(page, reporter);
    await verifyMultiSortToggle(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});