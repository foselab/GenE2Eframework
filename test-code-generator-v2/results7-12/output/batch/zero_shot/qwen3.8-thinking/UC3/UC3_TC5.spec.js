import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessCensusSheet, step2_performFilter, step3_performSort } from './UC3_TC5.functions.js';

test('UC3_TC5 - Test di usabilità della sezione schede censimento', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3_TC5', 'Test di usabilità della sezione schede censimento');

  await step1_accessCensusSheet(page, reporter);
  await step2_performFilter(page, reporter);
  await step3_performSort(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});