import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessDashboardAndTable, step2_verifyAllFunctionalityAccessible, step3_verifyAccessibilityStandards } from './UC2.3_TC7.functions.js';

test('UC2.3_TC7 - Visualizzazione tabella dati generali con accessibilità per utenti disabili', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2.3_TC7', 'Visualizzazione tabella dati generali con accessibilità per utenti disabili');

  await step1_accessDashboardAndTable(page, reporter);
  await step2_verifyAllFunctionalityAccessible(page, reporter);
  await step3_verifyAccessibilityStandards(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});