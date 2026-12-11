import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC2, openDashboardAndTable, selectUnavailableMunicipality, verifyErrorMessage } from './UC2.3_TC3.functions.js';

test("UC2.3_TC3 - Visualizzazione tabella dati generali con selezione di comune non disponibile", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC3", "Visualizzazione tabella dati generali con selezione di comune non disponibile");
    await preconditionUC2(page, reporter);
    await openDashboardAndTable(page, reporter);
    await selectUnavailableMunicipality(page, reporter);
    await verifyErrorMessage(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});