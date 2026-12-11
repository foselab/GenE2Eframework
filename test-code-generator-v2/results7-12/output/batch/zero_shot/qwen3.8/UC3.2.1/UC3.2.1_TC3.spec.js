import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { searchCensusSheetWithEmptyName } from './UC3.2.1_TC3.functions.js';

test.describe('UC3.2.1_TC3: Ricerca scheda censimento con campo nome vuoto', () => {
  test('Ricerca scheda censimento con campo nome vuoto', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC3", "Ricerca scheda censimento con campo nome vuoto");

    await searchCensusSheetWithEmptyName(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});