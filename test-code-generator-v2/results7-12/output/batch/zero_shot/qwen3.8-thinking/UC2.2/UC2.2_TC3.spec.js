import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_enterInvalidParameters, step3_attemptSearch } from './UC2.2_TC3.functions.js';

test('UC2.2_TC3 - Ricerca con parametri non validi', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2.2_TC3', 'Ricerca con parametri non validi');

  await step1_precondition(page, reporter);
  await step2_enterInvalidParameters(page, reporter);
  await step3_attemptSearch(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});