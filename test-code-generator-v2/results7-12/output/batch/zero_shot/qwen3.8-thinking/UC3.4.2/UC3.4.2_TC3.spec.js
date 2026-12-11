import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_searchNonExistent, step3_tryConfirmDelete } from './UC3.4.2_TC3.functions.js';

test('UC3.4.2_TC3 - Elimina scheda censimento non esistente', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.4.2_TC3', 'Elimina scheda censimento non esistente');

  await step1_precondition(page, reporter);
  await step2_searchNonExistent(page, reporter);
  await step3_tryConfirmDelete(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});