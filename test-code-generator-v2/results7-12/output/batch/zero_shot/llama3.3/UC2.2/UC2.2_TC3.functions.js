import { test, expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { openDashboard } from '../UC2/UC2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const insertInvalidSearchParameters = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);
  await dashboardPage.selectComune(0);
  await dashboardPage.selectPod('test');
  await dashboardPage.selectPanels('test');
  await dashboardPage.selectLights('test');
  if (reporter) {
    reporter.addStep('Insert invalid search parameters', true);
  }
};

export const tryToConfirmSearch = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);
  await dashboardPage.applySearch();
  if (reporter) {
    reporter.addStep('Try to confirm search', true);
  }
};

export const verifyError = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);
  await expect(dashboardPage.resultsCluster).not.toHaveCount(1, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify error', true);
  }
};