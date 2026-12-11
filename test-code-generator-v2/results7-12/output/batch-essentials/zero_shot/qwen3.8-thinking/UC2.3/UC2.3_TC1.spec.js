import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessDashboard, step2_verifyTableVisible, step3_verifyPaginationAndElementsPerPage } from './UC2.3_TC1.functions.js';

test('UC2.3_TC1 - Visualizzazione tabella dati generali con impostazioni predefinite', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2.3_TC1', 'Visualizzazione tabella dati generali con impostazioni predefinite');

  await step1_accessDashboard(page, reporter);
  await step2_verifyTableVisible(page, reporter);
  await step3_verifyPaginationAndElementsPerPage(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});