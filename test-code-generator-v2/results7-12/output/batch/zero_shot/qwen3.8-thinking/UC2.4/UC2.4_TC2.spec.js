import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_selectOneCity, step3_trySelectKPI, step4_verifyError } from './UC2.4_TC2.functions.js';

test('UC2.4_TC2 - Selezione di un solo comune per benchmarking', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2.4_TC2', 'Selezione di un solo comune per benchmarking');

  await step1_precondition(page, reporter);
  await step2_selectOneCity(page, reporter);
  await step3_trySelectKPI(page, reporter);
  await step4_verifyError(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});