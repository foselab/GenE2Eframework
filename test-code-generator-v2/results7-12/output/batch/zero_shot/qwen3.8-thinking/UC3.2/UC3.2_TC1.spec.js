import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_verifySearchBar, step3_enterValidParams, step4_verifyResults } from './UC3.2_TC1.functions.js';

test('UC3.2_TC1 - Ricerca con parametri validi', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.2_TC1', 'Ricerca con parametri validi');

  await step1_precondition(page, reporter);
  await step2_verifySearchBar(page, reporter);
  await step3_enterValidParams(page, reporter);
  await step4_verifyResults(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});