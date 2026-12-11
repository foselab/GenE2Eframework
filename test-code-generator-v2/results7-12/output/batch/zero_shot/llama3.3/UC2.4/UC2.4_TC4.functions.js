import { test, expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { loginWithValidCredentials } from '../UC2/UC2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const selectMaxCities = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  await dashboardPage.open();
  for (let i = 0; i < 10; i++) {
    await dashboardPage.selectCity(i);
  }
  await dashboardPage.selectKPI();
  if (reporter) {
    reporter.addStep('Select max cities', true);
  }
};

export const verifyChartDisplayedForMaxCities = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  const isChartContainerVisible = await dashboardPage.isChartContainerVisible();
  expect(isChartContainerVisible).toBe(true, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify chart displayed for max cities', true);
  }
};