import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_enterValidName, step3_verifyResults, step4_viewDetails } from './UC3.2.1_TC1.functions.js';

test('UC3.2.1_TC1 - Ricerca scheda censimento per nome con risultati validi', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.2.1_TC1', 'Ricerca scheda censimento per nome con risultati validi');

  await step1_precondition(page, reporter);
  await step2_enterValidName(page, reporter);
  await step3_verifyResults(page, reporter);
  await step4_viewDetails(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});