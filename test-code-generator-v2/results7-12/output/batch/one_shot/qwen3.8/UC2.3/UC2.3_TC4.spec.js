import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessDashboardAndTable, enterInvalidElementsPerPage, verifySystemBehavior } from './UC2.3_TC4.functions.js';

test("UC2.3_TC4 - Visualizzazione tabella dati generali con numero di elementi per pagina non valido", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC4", "Visualizzazione tabella dati generali con numero di elementi per pagina non valido");

    await accessDashboardAndTable(page, reporter);
    await enterInvalidElementsPerPage(page, reporter);
    await verifySystemBehavior(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});