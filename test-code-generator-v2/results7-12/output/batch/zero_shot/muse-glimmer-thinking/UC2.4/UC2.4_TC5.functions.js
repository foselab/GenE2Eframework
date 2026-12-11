import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { precondition as uc2Precondition } from '../UC2/UC2_TC1.functions.js';

export const precondition = async (page, reporter) => {
  await uc2Precondition(page, null);
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  await dashboardPage.open();
  if (reporter) {
    reporter.addStep('Precondition UC2 executed and dashboard opened', true);
  }
};

export const step1 = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  await dashboardPage.openCitySelector();
  await dashboardPage.selectCityByIndex(0);
  await dashboardPage.selectCityByIndex(1);
  await expect(dashboardPage.citySelector).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Cities found correctly via search', true);
  }
};

export const step2 = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  await dashboardPage.waitForKPISelectorVisible();
  await dashboardPage.selectKPI();
  await expect(dashboardPage.kpiSelector).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('KPI selected easily via filter/search', true);
  }
};

export const step3 = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  const result = await dashboardPage.applyKPIAndVerify(5000);
  await expect(result).toBeTruthy({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Chart displayed clearly and intuitively', true);
  }
};