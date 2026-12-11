import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performPrecondition, selectCities, chooseKPI, confirmAndVerifyChart } from './UC2.4_TC1.functions.js';

test('UC2.4_TC1 - Selezione di comuni e KPI validi per benchmarking', async ({ page }, testInfo) => {
  const browserName = testInfo.project.name;
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.4_TC1', 'Selezione di comuni e KPI validi per benchmarking');

  await performPrecondition(page, reporter);
  await selectCities(page, reporter);
  await chooseKPI(page, reporter);
  await confirmAndVerifyChart(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});