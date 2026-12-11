import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openDetailWithMissingData, verifyMissingDataMessage, checkAddDataOptions } from './UC3.4.5_TC3.functions.js';

test.describe('UC3.4.5_TC3: Visualizzazione dettaglio scheda censimento con dati mancanti', () => {
  test('Visualizzazione dettaglio scheda censimento con dati mancanti', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC3", "Visualizzazione dettaglio scheda censimento con dati mancanti");

    await openCensusSheetAndVerifyList(page, reporter);
    await clickAzioniAndVerifyPalette(page, reporter);
    await openDetailWithMissingData(page, reporter);
    await verifyMissingDataMessage(page, reporter);
    await checkAddDataOptions(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});