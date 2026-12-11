import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_leaveComuneEmpty, step3_attemptSearch } from './UC2.2_TC2.functions.js';

test('UC2.2_TC2 - Ricerca senza selezionare il comune', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2.2_TC2', 'Ricerca senza selezionare il comune');

  await step1_precondition(page, reporter);
  await step2_leaveComuneEmpty(page, reporter);
  await step3_attemptSearch(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});