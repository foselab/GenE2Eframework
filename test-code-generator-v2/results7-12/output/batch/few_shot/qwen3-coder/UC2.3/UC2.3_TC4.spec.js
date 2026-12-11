import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToDashboard, openDashboardAndScrollToTable, setInvalidElementsPerPage, verifyInvalidInputHandling } from './UC2.3_TC4.functions.js';

test("UC2.3_TC4 - Visualizzazione tabella dati generali con numero di elementi per pagina non valido", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC4", "Visualizzazione tabella dati generali con numero di elementi per pagina non valido");

    await navigateToDashboard(page, reporter);
    await openDashboardAndScrollToTable(page, reporter);
    await setInvalidElementsPerPage(page, reporter);
    await verifyInvalidInputHandling(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});