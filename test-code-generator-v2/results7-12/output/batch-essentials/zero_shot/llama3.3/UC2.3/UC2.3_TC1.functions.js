import { test, expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { openDashboard, verifyDashboardOpened } from '../UC2/UC2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const verifyTableContent = async (page, reporter) => {
  const dashboardPage = new DashboardPageGeneralDataTable(page);
  await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify table content', true);
  }
};

export const verifyPagination = async (page, reporter) => {
  const dashboardPage = new DashboardPageGeneralDataTable(page);
  await expect(dashboardPage.nextButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify pagination', true);
  }
};

export const verifyElementsPerPage = async (page, reporter) => {
  const dashboardPage = new DashboardPageGeneralDataTable(page);
  await expect(dashboardPage.elementsDropdown).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify elements per page', true);
  }
};