import { test, expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { loginWithValidCredentials } from '../UC2/UC2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const selectSingleCity = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  await dashboardPage.open();
  await dashboardPage.selectCity(0);
  if (reporter) {
    reporter.addStep('Select single city', true);
  }
};

export const verifyErrorDisplayed = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  const isChartContainerVisible = await dashboardPage.isChartContainerVisible();
  expect(isChartContainerVisible).toBe(false, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify error displayed', true);
  }
};