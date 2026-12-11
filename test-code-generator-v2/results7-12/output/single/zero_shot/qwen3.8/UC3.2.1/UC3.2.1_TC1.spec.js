import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { searchCensusSheetByName, viewCensusSheetDetails } from './UC3.2.1_TC1.functions.js';

test.describe('UC3.2.1_TC1: Ricerca scheda censimento per nome con risultati validi', () => {
  test('Ricerca scheda censimento per nome con risultati validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC1", "Ricerca scheda censimento per nome con risultati validi");

    await performLogin(page, null);

    await openCensusSheetSection(page, reporter);

    await searchCensusSheetByName(page, reporter);

    await viewCensusSheetDetails(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});