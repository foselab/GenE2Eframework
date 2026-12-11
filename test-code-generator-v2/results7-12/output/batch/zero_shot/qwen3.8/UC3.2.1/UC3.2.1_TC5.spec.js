import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { searchCensusSheetWithLongName } from './UC3.2.1_TC5.functions.js';

test.describe('UC3.2.1_TC5: Ricerca scheda censimento con nome lungo', () => {
  test('Ricerca scheda censimento con nome lungo', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC5", "Ricerca scheda censimento con nome lungo");

    await searchCensusSheetWithLongName(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});