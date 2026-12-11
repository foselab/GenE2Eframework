import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_enterSpecialChars, step3_verifyResults, step4_verifyAccuracy } from './UC3.2.1_TC4.functions.js';

test('UC3.2.1_TC4 - Ricerca scheda censimento con caratteri speciali nel nome', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.2.1_TC4', 'Ricerca scheda censimento con caratteri speciali nel nome');

  await step1_precondition(page, reporter);
  await step2_enterSpecialChars(page, reporter);
  await step3_verifyResults(page, reporter);
  await step4_verifyAccuracy(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});