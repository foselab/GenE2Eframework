import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToDashboard, openDashboardAndScrollToTable, verifyAccessibility, verifyWCAGCompliance } from './UC2.3_TC7.functions.js';

test("UC2.3_TC7 - Visualizzazione tabella dati generali con accessibilità per utenti disabili", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC7", "Visualizzazione tabella dati generali con accessibilità per utenti disabili");

    await navigateToDashboard(page, reporter);
    await openDashboardAndScrollToTable(page, reporter);
    await verifyAccessibility(page, reporter);
    await verifyWCAGCompliance(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});