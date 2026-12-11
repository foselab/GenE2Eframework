import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC2, accessDashboardAndScroll, enterInvalidElementsPerPage, verifyInvalidInputHandling } from './UC2.3_TC4.functions.js';

test("UC2.3_TC4 - Visualizzazione tabella dati generali con numero di elementi per pagina non valido", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC4", "Visualizzazione tabella dati generali con numero di elementi per pagina non valido");
    await preconditionUC2(page, reporter);
    await accessDashboardAndScroll(page, reporter);
    await enterInvalidElementsPerPage(page, reporter);
    await verifyInvalidInputHandling(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});