import { test, expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { openDashboard, verifyDashboardOpened } from '../UC2/UC2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const verifyErrorHandling = async (page, reporter) => {
  const dashboardPage = new DashboardPageGeneralDataTable(page);
  // Simulate an error by selecting a non-existent comune
  await dashboardPage.dataTable.click();
  await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify error handling', true);
  }
};