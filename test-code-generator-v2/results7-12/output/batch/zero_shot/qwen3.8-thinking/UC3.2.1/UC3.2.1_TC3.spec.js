import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_confirmEmptySearch, step3_verifyErrorMessage, step4_enterValidNameAndSearch } from './UC3.2.1_TC3.functions.js';

test('UC3.2.1_TC3 - Ricerca scheda censimento con campo nome vuoto', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.2.1_TC3', 'Ricerca scheda censimento con campo nome vuoto');

  await step1_precondition(page, reporter);
  await step2_confirmEmptySearch(page, reporter);
  await step3_verifyErrorMessage(page, reporter);
  await step4_enterValidNameAndSearch(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});