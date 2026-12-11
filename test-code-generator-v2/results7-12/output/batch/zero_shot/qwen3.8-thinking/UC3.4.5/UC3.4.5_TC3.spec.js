import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_openDetailWithPartialData, step3_verifyMissingDataMessage, step4_checkAddDataOptions } from './UC3.4.5_TC3.functions.js';

test('UC3.4.5_TC3 - Visualizzazione dettaglio scheda censimento con dati mancanti', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.4.5_TC3', 'Visualizzazione dettaglio scheda censimento con dati mancanti');

  await step1_precondition(page, reporter);
  await step2_openDetailWithPartialData(page, reporter);
  await step3_verifyMissingDataMessage(page, reporter);
  await step4_checkAddDataOptions(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});