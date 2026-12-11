import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { searchCensusSheetWithNonExistentName } from './UC3.2.1_TC2.functions.js';

test.describe('UC3.2.1_TC2: Ricerca scheda censimento con nome non esistente', () => {
  test('Ricerca scheda censimento con nome non esistente', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC2", "Ricerca scheda censimento con nome non esistente");

    await searchCensusSheetWithNonExistentName(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});