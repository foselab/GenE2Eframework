import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_selectValidParameters, step3_confirmSearch, step4_viewDetails } from './UC2.2_TC1.functions.js';

test('UC2.2_TC1 - Ricerca impianti di illuminazione con parametri validi', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2.2_TC1', 'Ricerca impianti di illuminazione con parametri validi');

  await step1_precondition(page, reporter);
  await step2_selectValidParameters(page, reporter);
  await step3_confirmSearch(page, reporter);
  await step4_viewDetails(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});