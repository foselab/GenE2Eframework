import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_selectMaxCities, step3_selectKPI, step4_verifyChart } from './UC2.4_TC4.functions.js';

test('UC2.4_TC4 - Boundary test: selezione del massimo numero di comuni consentito', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2.4_TC4', 'Boundary test: selezione del massimo numero di comuni consentito');

  await step1_precondition(page, reporter);
  await step2_selectMaxCities(page, reporter);
  await step3_selectKPI(page, reporter);
  await step4_verifyChart(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});