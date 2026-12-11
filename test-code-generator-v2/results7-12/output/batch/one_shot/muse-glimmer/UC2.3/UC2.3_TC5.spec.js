import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC2, accessDashboardAndScroll, sortByMultipleColumns, verifyMultiColumnSorting } from './UC2.3_TC5.functions.js';

test("UC2.3_TC5 - Visualizzazione tabella dati generali con ordinamento su più colonne", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC5", "Visualizzazione tabella dati generali con ordinamento su più colonne");
    await preconditionUC2(page, reporter);
    await accessDashboardAndScroll(page, reporter);
    await sortByMultipleColumns(page, reporter);
    await verifyMultiColumnSorting(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});