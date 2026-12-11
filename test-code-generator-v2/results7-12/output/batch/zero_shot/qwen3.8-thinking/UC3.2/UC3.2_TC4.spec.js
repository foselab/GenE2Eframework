import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_verifySearchBar, step3_enterManyParams, step4_verifyResults } from './UC3.2_TC4.functions.js';

test('UC3.2_TC4 - Ricerca con molti parametri', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.2_TC4', 'Ricerca con molti parametri');

  await step1_precondition(page, reporter);
  await step2_verifySearchBar(page, reporter);
  await step3_enterManyParams(page, reporter);
  await step4_verifyResults(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});