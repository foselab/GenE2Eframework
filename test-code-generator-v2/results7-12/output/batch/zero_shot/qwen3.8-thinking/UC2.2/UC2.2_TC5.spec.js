import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_selectMaxParameters, step3_confirmSearch } from './UC2.2_TC5.functions.js';

test('UC2.2_TC5 - Boundary test: ricerca con il massimo numero di parametri', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2.2_TC5', 'Boundary test: ricerca con il massimo numero di parametri');

  await step1_precondition(page, reporter);
  await step2_selectMaxParameters(page, reporter);
  await step3_confirmSearch(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});