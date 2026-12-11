import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessDashboardAndTable, step2_navigateBeyondAvailablePages, step3_verifyTableState } from './UC2.3_TC3.functions.js';

test('UC2.3_TC3 - Visualizzazione tabella dati generali con selezione di comune non disponibile', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2.3_TC3', 'Visualizzazione tabella dati generali con selezione di comune non disponibile');

  await step1_accessDashboardAndTable(page, reporter);
  await step2_navigateBeyondAvailablePages(page, reporter);
  await step3_verifyTableState(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});