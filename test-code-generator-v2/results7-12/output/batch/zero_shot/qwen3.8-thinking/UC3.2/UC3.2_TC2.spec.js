import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_verifySearchBar, step3_attemptEmptySearch, step4_verifyNoResults } from './UC3.2_TC2.functions.js';

test('UC3.2_TC2 - Ricerca senza parametri', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.2_TC2', 'Ricerca senza parametri');

  await step1_precondition(page, reporter);
  await step2_verifySearchBar(page, reporter);
  await step3_attemptEmptySearch(page, reporter);
  await step4_verifyNoResults(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});