import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { selectDeleteNonExistentSheet, attemptConfirmDeleteNonExistent } from './UC3.4.2_TC3.functions.js';

test.describe('UC3.4.2_TC3: Elimina scheda censimento non esistente', () => {
  test('Elimina scheda censimento non esistente', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.2_TC3", "Elimina scheda censimento non esistente");

    await openCensusSheetAndVerifyList(page, null);
    await clickAzioniAndVerifyPalette(page, null);
    await selectDeleteNonExistentSheet(page, reporter);
    await attemptConfirmDeleteNonExistent(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});