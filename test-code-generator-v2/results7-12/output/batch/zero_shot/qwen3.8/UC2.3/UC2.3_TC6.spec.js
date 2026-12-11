import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { verifyQuickSelection } from './UC2.3_TC6.functions.js';

test.describe('UC2.3_TC6: Visualizzazione tabella dati generali con selezione rapida di comuni', () => {
  test('Visualizzazione tabella dati generali con selezione rapida di comuni', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC6", "Visualizzazione tabella dati generali con selezione rapida di comuni");

    await verifyQuickSelection(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});