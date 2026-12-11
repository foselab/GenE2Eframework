import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessDashboardAndTable, step2_quickNavigateToPage, step3_verifyQuickSelectionFunctionality } from './UC2.3_TC6.functions.js';

test('UC2.3_TC6 - Visualizzazione tabella dati generali con selezione rapida di comuni', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2.3_TC6', 'Visualizzazione tabella dati generali con selezione rapida di comuni');

  await step1_accessDashboardAndTable(page, reporter);
  await step2_quickNavigateToPage(page, reporter);
  await step3_verifyQuickSelectionFunctionality(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});