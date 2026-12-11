import { test, expect } from '@playwright/test';

import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

import { openGeneralDataTable, verifyGeneralDataTableContent, verifyPaginationAndElementsPerPage } from './UC2.3_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2.3_TC1: Visualizzazione tabella dati generali con impostazioni predefinite', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase("UC2.3_TC1", "Visualizzazione tabella dati generali con impostazioni predefinite");

  await loginAndOpenDashboard(page, reporter);
  await openGeneralDataTable(page, reporter);
  await verifyGeneralDataTableContent(page, reporter);
  await verifyPaginationAndElementsPerPage(page, reporter);

  reporter.onTestEnd(test, { status: "passed" });
});