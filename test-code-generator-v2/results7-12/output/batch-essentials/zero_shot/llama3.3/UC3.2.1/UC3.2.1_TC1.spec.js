import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { searchWithValidName, verifySearchResults, viewDetails } from './UC3.2.1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.2.1_TC1: Ricerca scheda censimento per nome con risultati validi', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.2.1_TC1', 'Ricerca scheda censimento per nome con risultati validi');
  await loginWithValidCredentials(page, null);
  await searchWithValidName(page, reporter);
  await verifySearchResults(page, reporter);
  await viewDetails(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});