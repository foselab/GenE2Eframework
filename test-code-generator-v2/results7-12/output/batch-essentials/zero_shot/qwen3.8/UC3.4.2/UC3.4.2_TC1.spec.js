import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { selectDeleteOperation, confirmDeleteOperation } from './UC3.4.2_TC1.functions.js';

test.describe('UC3.4.2_TC1: Elimina scheda censimento con conferma', () => {
  test('Elimina scheda censimento con conferma', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.2_TC1", "Elimina scheda censimento con conferma");

    await openCensusSheetAndVerifyList(page, null);
    await clickAzioniAndVerifyPalette(page, null);
    await selectDeleteOperation(page, reporter);
    await confirmDeleteOperation(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});