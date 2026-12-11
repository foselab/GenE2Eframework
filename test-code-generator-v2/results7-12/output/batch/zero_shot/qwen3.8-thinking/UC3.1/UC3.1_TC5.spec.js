import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessCensusSheet, step2_search } from './UC3.1_TC5.functions.js';

test('UC3.1_TC5 - Visualizzazione schede censimento con ricerca', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.1_TC5', 'Visualizzazione schede censimento con ricerca');

  await step1_accessCensusSheet(page, reporter);
  await step2_search(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});