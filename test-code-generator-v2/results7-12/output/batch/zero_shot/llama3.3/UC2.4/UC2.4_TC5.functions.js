import { test, expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { loginWithValidCredentials } from '../UC2/UC2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const searchAndSelectCities = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  await dashboardPage.open();
  await dashboardPage.openCitySelector();
  await dashboardPage.selectCityByIndex(0);
  await dashboardPage.selectCityByIndex(1);
  await dashboardPage.selectKPI();
  if (reporter) {
    reporter.addStep('Search and select cities', true);
  }
};

export const verifyChartDisplayedAfterSearch = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  const isChartContainerVisible = await dashboardPage.isChartContainerVisible();
  expect(isChartContainerVisible).toBe(true, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify chart displayed after search', true);
  }
};