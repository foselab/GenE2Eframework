import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openDashboardPageAndTable, verifyInvalidInputHandling, verifyDefaultSettings } from './UC2.3_TC4.functions.js';

test("UC2.3_TC4 - Visualizzazione tabella dati generali con numero di elementi per pagina non valido", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC4", "Visualizzazione tabella dati generali con numero di elementi per pagina non valido");

    await openDashboardPageAndTable(page, reporter);
    await verifyInvalidInputHandling(page, reporter);
    await verifyDefaultSettings(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});