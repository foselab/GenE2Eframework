import { test, expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { openDashboard } from '../UC2/UC2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const leaveComuneFieldEmpty = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);
  await dashboardPage.selectComune(-1);
  if (reporter) {
    reporter.addStep('Leave comune field empty', true);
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