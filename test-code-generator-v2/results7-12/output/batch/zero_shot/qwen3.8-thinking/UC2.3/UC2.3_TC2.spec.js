import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessDashboardAndTable, step2_sortByColumn, step3_verifySortAlternation } from './UC2.3_TC2.functions.js';

test('UC2.3_TC2 - Visualizzazione tabella dati generali con ordinamento personalizzato', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2.3_TC2', 'Visualizzazione tabella dati generali con ordinamento personalizzato');

  await step1_accessDashboardAndTable(page, reporter);
  await step2_sortByColumn(page, reporter);
  await step3_verifySortAlternation(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});