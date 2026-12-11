import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { verifyMultiColumnSorting } from './UC2.3_TC5.functions.js';

test.describe('UC2.3_TC5: Visualizzazione tabella dati generali con ordinamento su più colonne', () => {
  test('Visualizzazione tabella dati generali con ordinamento su più colonne', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC5", "Visualizzazione tabella dati generali con ordinamento su più colonne");

    await verifyMultiColumnSorting(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});