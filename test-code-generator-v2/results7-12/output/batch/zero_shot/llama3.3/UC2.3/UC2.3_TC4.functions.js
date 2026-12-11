import { test, expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { openDashboard, verifyDashboardOpened } from '../UC2/UC2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const verifyInvalidInputHandling = async (page, reporter) => {
  const dashboardPage = new DashboardPageGeneralDataTable(page);
  // Simulate an invalid input by selecting a non-numeric value
  await dashboardPage.elementsDropdown.selectOption('abc');
  await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify invalid input handling', true);
  }
};