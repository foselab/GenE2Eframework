import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessCensusSheet, step2_cancelAction } from './UC3.4_TC5.functions.js';

test('UC3.4_TC5 - Annullamento dell\'azione selezionata', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.4_TC5', 'Annullamento dell\'azione selezionata');

  await step1_accessCensusSheet(page, reporter);
  await step2_cancelAction(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});