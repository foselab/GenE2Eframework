import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { verifyInvalidPageSize } from './UC2.3_TC4.functions.js';

test.describe('UC2.3_TC4: Visualizzazione tabella dati generali con numero di elementi per pagina non valido', () => {
  test('Visualizzazione tabella dati generali con numero di elementi per pagina non valido', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC4", "Visualizzazione tabella dati generali con numero di elementi per pagina non valido");

    await verifyInvalidPageSize(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});