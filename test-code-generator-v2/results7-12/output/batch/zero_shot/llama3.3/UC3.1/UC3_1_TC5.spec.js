import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPage, searchForData, verifySearchResults } from './UC3_1_TC5.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3_1_TC5: Visualizzazione schede censimento con ricerca', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3_1_TC5', 'Visualizzazione schede censimento con ricerca');
  await loginWithValidCredentials(page, null);
  await openCensusSheetPage(page, reporter);
  await searchForData(page, reporter);
  await verifySearchResults(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});