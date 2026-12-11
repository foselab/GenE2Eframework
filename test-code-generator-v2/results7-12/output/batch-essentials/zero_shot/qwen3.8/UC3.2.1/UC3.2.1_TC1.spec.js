import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { searchCensusSheetByNameWithValidResults } from './UC3.2.1_TC1.functions.js';

test.describe('UC3.2.1_TC1: Ricerca scheda censimento per nome con risultati validi', () => {
  test('Ricerca scheda censimento per nome con risultati validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC1", "Ricerca scheda censimento per nome con risultati validi");

    await searchCensusSheetByNameWithValidResults(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});