import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndNavigateToDashboard, viewAccessibleTable, verifyAccessibleFeatures, verifyWCAGCompliance } from './UC2.3_TC7.functions.js';

test('UC2.3_TC7 - Visualizzazione tabella dati generali con accessibilità per utenti disabili', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC2.3_TC7', 'Visualizzazione tabella dati generali con accessibilità per utenti disabili');

    await loginAndNavigateToDashboard(page, reporter);
    await viewAccessibleTable(page, reporter);
    await verifyAccessibleFeatures(page, reporter);
    await verifyWCAGCompliance(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});