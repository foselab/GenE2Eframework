import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessDashboardAndTable, step2_sortMultipleColumns, step3_verifySortAlternationMultipleColumns } from './UC2.3_TC5.functions.js';

test('UC2.3_TC5 - Visualizzazione tabella dati generali con ordinamento su più colonne', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2.3_TC5', 'Visualizzazione tabella dati generali con ordinamento su più colonne');

  await step1_accessDashboardAndTable(page, reporter);
  await step2_sortMultipleColumns(page, reporter);
  await step3_verifySortAlternationMultipleColumns(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});