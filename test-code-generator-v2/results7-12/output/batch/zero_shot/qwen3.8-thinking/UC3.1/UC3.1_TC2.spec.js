import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessCensusSheetNoData, step2_verifyNoData } from './UC3.1_TC2.functions.js';

test('UC3.1_TC2 - Visualizzazione schede censimento con nessun dato', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.1_TC2', 'Visualizzazione schede censimento con nessun dato');

  await step1_accessCensusSheetNoData(page, reporter);
  await step2_verifyNoData(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});