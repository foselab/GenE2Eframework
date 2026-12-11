import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC2/UC2_TC1.functions.js';

import { selectMaxCities, verifyChartDisplayedForMaxCities } from './UC2.4_TC4.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2.4_TC4: Boundary test: selezione del massimo numero di comuni consentito', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.4_TC4', 'Boundary test: selezione del massimo numero di comuni consentito');
  await loginWithValidCredentials(page, null);
  await selectMaxCities(page, reporter);
  await verifyChartDisplayedForMaxCities(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});