import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetAndVerifyList, selectAndCancelAction } from './UC3.4_TC5.functions.js';

test.describe('UC3.4_TC5: Annullamento dell’azione selezionata', () => {
  test('Annullamento dell’azione selezionata', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4_TC5", "Annullamento dell’azione selezionata");

    await openCensusSheetAndVerifyList(page, reporter);
    await selectAndCancelAction(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});