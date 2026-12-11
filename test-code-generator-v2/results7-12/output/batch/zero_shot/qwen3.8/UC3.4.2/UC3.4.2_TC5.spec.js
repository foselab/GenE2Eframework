import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { selectDeleteWithClearMessage, confirmDeleteWithClearMessage } from './UC3.4.2_TC5.functions.js';

test.describe('UC3.4.2_TC5: Usabilità: eliminazione di scheda censimento con messaggio di conferma chiaro', () => {
  test('Usabilità: eliminazione di scheda censimento con messaggio di conferma chiaro', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.2_TC5", "Usabilità: eliminazione di scheda censimento con messaggio di conferma chiaro");

    await openCensusSheetAndVerifyList(page, null);
    await clickAzioniAndVerifyPalette(page, null);
    await selectDeleteWithClearMessage(page, reporter);
    await confirmDeleteWithClearMessage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});