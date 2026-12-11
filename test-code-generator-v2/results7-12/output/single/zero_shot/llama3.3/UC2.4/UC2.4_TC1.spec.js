import { test, expect } from '@playwright/test';

import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

import { selectCities, selectKPI, verifyResults } from './UC2.4_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2.4_TC1: Selezione di comuni e KPI validi per benchmarking', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase("UC2.4_TC1", "Selezione di comuni e KPI validi per benchmarking");

  await loginAndOpenDashboard(page, reporter);
  await selectCities(page, reporter);
  await selectKPI(page, reporter);
  const resultsVisible = await verifyResults(page, reporter);
  expect(resultsVisible).toBe(true);

  reporter.onTestEnd(test, { status: "passed" });
});