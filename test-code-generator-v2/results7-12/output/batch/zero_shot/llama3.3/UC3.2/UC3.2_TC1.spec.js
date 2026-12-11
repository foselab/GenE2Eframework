import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPage } from '../UC3/UC3_TC1.functions.js';

import { searchWithValidParameters, verifySearchResults } from './UC3.2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.2_TC1: Ricerca con parametri validi', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.2_TC1', 'Ricerca con parametri validi');
  await loginWithValidCredentials(page, null);
  await openCensusSheetPage(page, reporter);
  await searchWithValidParameters(page, reporter);
  await verifySearchResults(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});