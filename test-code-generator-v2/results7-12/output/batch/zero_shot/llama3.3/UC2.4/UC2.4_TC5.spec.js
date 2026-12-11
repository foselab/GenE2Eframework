import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC2/UC2_TC1.functions.js';

import { searchAndSelectCities, verifyChartDisplayedAfterSearch } from './UC2.4_TC5.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2.4_TC5: Usabilità: selezione dei comuni e KPI tramite ricerca', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.4_TC5', 'Usabilità: selezione dei comuni e KPI tramite ricerca');
  await loginWithValidCredentials(page, null);
  await searchAndSelectCities(page, reporter);
  await verifyChartDisplayedAfterSearch(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});