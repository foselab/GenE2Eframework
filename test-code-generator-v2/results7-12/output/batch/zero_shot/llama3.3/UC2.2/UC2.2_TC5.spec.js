import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openDashboard } from '../UC2/UC2_TC1.functions.js';

import { selectAllSearchParameters, confirmSearch, verifySearchResults } from './UC2.2_TC5.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2.2_TC5: Boundary test: ricerca con il massimo numero di parametri', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.2_TC5', 'Boundary test: ricerca con il massimo numero di parametri');
  await loginWithValidCredentials(page, null);
  await openDashboard(page, null);
  await selectAllSearchParameters(page, reporter);
  await confirmSearch(page, reporter);
  await verifySearchResults(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});