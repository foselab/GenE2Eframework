import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { selectMultipleSheetsForDeletion, confirmMultipleDeletions } from './UC3.4.2_TC4.functions.js';

test.describe('UC3.4.2_TC4: Boundary test: eliminazione di più schede contemporaneamente', () => {
  test('Boundary test: eliminazione di più schede contemporaneamente', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.2_TC4", "Boundary test: eliminazione di più schede contemporaneamente");

    await openCensusSheetAndVerifyList(page, null);
    await clickAzioniAndVerifyPalette(page, null);
    await selectMultipleSheetsForDeletion(page, reporter);
    await confirmMultipleDeletions(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});