import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_enterNonExistentName, step3_verifyNoResults, step4_verifyFeedback } from './UC3.2.1_TC2.functions.js';

test('UC3.2.1_TC2 - Ricerca scheda censimento con nome non esistente', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.2.1_TC2', 'Ricerca scheda censimento con nome non esistente');

  await step1_precondition(page, reporter);
  await step2_enterNonExistentName(page, reporter);
  await step3_verifyNoResults(page, reporter);
  await step4_verifyFeedback(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});