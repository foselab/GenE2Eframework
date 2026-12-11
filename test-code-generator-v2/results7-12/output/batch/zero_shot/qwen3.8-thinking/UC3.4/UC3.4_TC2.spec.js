import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessCensusSheet, step2_clickUnavailableAction } from './UC3.4_TC2.functions.js';

test('UC3.4_TC2 - Selezione di un\'azione non disponibile', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.4_TC2', 'Selezione di un\'azione non disponibile');

  await step1_accessCensusSheet(page, reporter);
  await step2_clickUnavailableAction(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});