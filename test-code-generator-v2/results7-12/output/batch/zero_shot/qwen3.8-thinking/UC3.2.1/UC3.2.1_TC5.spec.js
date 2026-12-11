import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_enterLongName, step3_verifyResults, step4_verifyNoTruncation } from './UC3.2.1_TC5.functions.js';

test('UC3.2.1_TC5 - Ricerca scheda censimento con nome lungo', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.2.1_TC5', 'Ricerca scheda censimento con nome lungo');

  await step1_precondition(page, reporter);
  await step2_enterLongName(page, reporter);
  await step3_verifyResults(page, reporter);
  await step4_verifyNoTruncation(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});