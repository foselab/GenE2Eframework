import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC2/UC2_TC1.functions.js';

import { selectCitiesAndKpi, verifyChartDisplayed } from './UC2.4_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2.4_TC1: Selezione di comuni e KPI validi per benchmarking', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.4_TC1', 'Selezione di comuni e KPI validi per benchmarking');
  await loginWithValidCredentials(page, null);
  await selectCitiesAndKpi(page, reporter);
  await verifyChartDisplayed(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});