import { test, expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { openDashboard, verifyDashboardOpened } from '../UC2/UC2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const verifyQuickSelection = async (page, reporter) => {
  const dashboardPage = new DashboardPageGeneralDataTable(page);
  // Simulate a quick selection by clicking on a comune
  await dashboardPage.dataTable.click();
  await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify quick selection', true);
  }
};