import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndNavigateToDashboard, viewGeneralDataTable, attemptInvalidElementsPerPage, verifySystemHandlesInvalidInput } from './UC2.3_TC4.functions.js';

test('UC2.3_TC4 - Visualizzazione tabella dati generali con numero di elementi per pagina non valido', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC2.3_TC4', 'Visualizzazione tabella dati generali con numero di elementi per pagina non valido');

    await loginAndNavigateToDashboard(page, reporter);
    await viewGeneralDataTable(page, reporter);
    await attemptInvalidElementsPerPage(page, reporter);
    await verifySystemHandlesInvalidInput(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});