import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { searchCensusSheet } from './UC3.2_TC1.functions.js';

test.describe('UC3.2_TC1: Ricerca con parametri validi', () => {
  test('Ricerca con parametri validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC1", "Ricerca con parametri validi");

    await performLogin(page, null);

    await openCensusSheetSection(page, reporter);

    await searchCensusSheet(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});