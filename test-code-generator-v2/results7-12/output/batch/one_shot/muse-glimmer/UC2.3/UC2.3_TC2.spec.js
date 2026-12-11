import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC2, accessDashboardAndScroll, sortByColumn, verifySortingToggle } from './UC2.3_TC2.functions.js';

test("UC2.3_TC2 - Visualizzazione tabella dati generali con ordinamento personalizzato", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC2", "Visualizzazione tabella dati generali con ordinamento personalizzato");
    await preconditionUC2(page, reporter);
    await accessDashboardAndScroll(page, reporter);
    await sortByColumn(page, reporter);
    await verifySortingToggle(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});