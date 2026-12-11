import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_selectCities, step3_trySelectInvalidKPI, step4_verifyError } from './UC2.4_TC3.functions.js';

test('UC2.4_TC3 - Selezione di KPI non valido per benchmarking', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2.4_TC3', 'Selezione di KPI non valido per benchmarking');

  await step1_precondition(page, reporter);
  await step2_selectCities(page, reporter);
  await step3_trySelectInvalidKPI(page, reporter);
  await step4_verifyError(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});