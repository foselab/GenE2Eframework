import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_selectDeleteVerifyMessage, step3_confirmDeleteVerifySuccess } from './UC3.4.2_TC5.functions.js';

test('UC3.4.2_TC5 - Usabilità: eliminazione di scheda censimento con messaggio di conferma chiaro', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.4.2_TC5', 'Usabilità: eliminazione di scheda censimento con messaggio di conferma chiaro');

  await step1_precondition(page, reporter);
  await step2_selectDeleteVerifyMessage(page, reporter);
  await step3_confirmDeleteVerifySuccess(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});