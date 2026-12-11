import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessCensusSheetSection, searchCensusSheets } from './UC3.1_TC5.functions.js';

test.describe('UC3.1_TC5: Visualizzazione schede censimento con ricerca', () => {
  test('Visualizzazione schede censimento con ricerca', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.1_TC5", "Visualizzazione schede censimento con ricerca");

    await accessCensusSheetSection(page, reporter);
    await searchCensusSheets(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});