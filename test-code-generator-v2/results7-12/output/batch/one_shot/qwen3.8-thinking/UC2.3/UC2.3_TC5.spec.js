import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndNavigateToDashboard, viewGeneralDataTable, sortByMultipleColumns, verifyMultiColumnSortToggle } from './UC2.3_TC5.functions.js';

test('UC2.3_TC5 - Visualizzazione tabella dati generali con ordinamento su più colonne', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC2.3_TC5', 'Visualizzazione tabella dati generali con ordinamento su più colonne');

    await loginAndNavigateToDashboard(page, reporter);
    await viewGeneralDataTable(page, reporter);
    await sortByMultipleColumns(page, reporter);
    await verifyMultiColumnSortToggle(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});