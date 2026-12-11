import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_selectDelete, step3_cancelDelete } from './UC3.4.2_TC2.functions.js';

test('UC3.4.2_TC2 - Annullamento eliminazione scheda censimento', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.4.2_TC2', 'Annullamento eliminazione scheda censimento');

  await step1_precondition(page, reporter);
  await step2_selectDelete(page, reporter);
  await step3_cancelDelete(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});