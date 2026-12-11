import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_selectMultipleForDelete, step3_confirmAllDeletes } from './UC3.4.2_TC4.functions.js';

test('UC3.4.2_TC4 - Boundary test: eliminazione di più schede contemporaneamente', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.4.2_TC4', 'Boundary test: eliminazione di più schede contemporaneamente');

  await step1_precondition(page, reporter);
  await step2_selectMultipleForDelete(page, reporter);
  await step3_confirmAllDeletes(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});