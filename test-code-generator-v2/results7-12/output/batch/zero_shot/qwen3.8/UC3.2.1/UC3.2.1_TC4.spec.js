import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { searchCensusSheetWithSpecialCharacters } from './UC3.2.1_TC4.functions.js';

test.describe('UC3.2.1_TC4: Ricerca scheda censimento con caratteri speciali nel nome', () => {
  test('Ricerca scheda censimento con caratteri speciali nel nome', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC4", "Ricerca scheda censimento con caratteri speciali nel nome");

    await searchCensusSheetWithSpecialCharacters(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});