import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { verifyCustomSorting } from './UC2.3_TC2.functions.js';

test.describe('UC2.3_TC2: Visualizzazione tabella dati generali con ordinamento personalizzato', () => {
  test('Visualizzazione tabella dati generali con ordinamento personalizzato', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC2", "Visualizzazione tabella dati generali con ordinamento personalizzato");

    await verifyCustomSorting(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});