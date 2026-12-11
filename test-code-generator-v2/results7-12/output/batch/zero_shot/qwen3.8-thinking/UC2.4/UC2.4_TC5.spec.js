import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_searchAndSelectCities, step3_selectKPI, step4_verifyChart } from './UC2.4_TC5.functions.js';

test('UC2.4_TC5 - Usabilità: selezione dei comuni e KPI tramite ricerca', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2.4_TC5', 'Usabilità: selezione dei comuni e KPI tramite ricerca');

  await step1_precondition(page, reporter);
  await step2_searchAndSelectCities(page, reporter);
  await step3_selectKPI(page, reporter);
  await step4_verifyChart(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});