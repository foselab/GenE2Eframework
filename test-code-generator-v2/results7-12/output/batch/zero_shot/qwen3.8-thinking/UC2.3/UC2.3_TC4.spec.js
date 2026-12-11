import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessDashboardAndTable, step2_changeElementsPerPage, step3_verifySystemHandlesInput } from './UC2.3_TC4.functions.js';

test('UC2.3_TC4 - Visualizzazione tabella dati generali con numero di elementi per pagina non valido', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2.3_TC4', 'Visualizzazione tabella dati generali con numero di elementi per pagina non valido');

  await step1_accessDashboardAndTable(page, reporter);
  await step2_changeElementsPerPage(page, reporter);
  await step3_verifySystemHandlesInput(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});