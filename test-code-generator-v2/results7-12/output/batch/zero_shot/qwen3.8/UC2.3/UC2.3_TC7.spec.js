import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { verifyAccessibility } from './UC2.3_TC7.functions.js';

test.describe('UC2.3_TC7: Visualizzazione tabella dati generali con accessibilità per utenti disabili', () => {
  test('Visualizzazione tabella dati generali con accessibilità per utenti disabili', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC7", "Visualizzazione tabella dati generali con accessibilità per utenti disabili");

    await verifyAccessibility(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});