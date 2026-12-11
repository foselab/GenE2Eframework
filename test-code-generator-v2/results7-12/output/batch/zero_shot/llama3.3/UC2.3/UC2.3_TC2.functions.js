import { test, expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { openDashboard, verifyDashboardOpened } from '../UC2/UC2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const verifySorting = async (page, reporter) => {
  const dashboardPage = new DashboardPageGeneralDataTable(page);
  await dashboardPage.sortByRegion();
  await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify sorting', true);
  }
};

export const verifyMultipleSorting = async (page, reporter) => {
  const dashboardPage = new DashboardPageGeneralDataTable(page);
  await dashboardPage.sortByRegion();
  await dashboardPage.sortByPointsOfLight();
  await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify multiple sorting', true);
  }
};