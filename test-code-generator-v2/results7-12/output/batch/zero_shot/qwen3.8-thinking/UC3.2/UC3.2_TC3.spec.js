import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_verifySearchBar, step3_enterInvalidParams, step4_verifyError } from './UC3.2_TC3.functions.js';

test('UC3.2_TC3 - Ricerca con parametri non validi', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.2_TC3', 'Ricerca con parametri non validi');

  await step1_precondition(page, reporter);
  await step2_verifySearchBar(page, reporter);
  await step3_enterInvalidParams(page, reporter);
  await step4_verifyError(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});