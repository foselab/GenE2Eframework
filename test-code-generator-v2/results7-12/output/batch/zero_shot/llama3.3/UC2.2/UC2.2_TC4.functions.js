import { test, expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { openDashboard } from '../UC2/UC2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const selectMultipleComuni = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);
  await dashboardPage.selectComune(0);
  await dashboardPage.selectComune(1);
  if (reporter) {
    reporter.addStep('Select multiple comuni', true);
  }
};

export const confirmSearch = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);
  await dashboardPage.applySearch();
  if (reporter) {
    reporter.addStep('Confirm search', true);
  }
};

export const verifySearchResults = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);
  await expect(dashboardPage.resultsCluster).toHaveCount(2, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify search results', true);
  }
};