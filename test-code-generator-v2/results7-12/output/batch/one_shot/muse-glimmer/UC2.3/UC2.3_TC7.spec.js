import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC2, accessDashboardWithAccessibility, verifyAccessibilityFeatures, checkWCAGCompliance } from './UC2.3_TC7.functions.js';

test("UC2.3_TC7 - Visualizzazione tabella dati generali con accessibilità per utenti disabili", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC7", "Visualizzazione tabella dati generali con accessibilità per utenti disabili");
    await preconditionUC2(page, reporter);
    await accessDashboardWithAccessibility(page, reporter);
    await verifyAccessibilityFeatures(page, reporter);
    await checkWCAGCompliance(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});