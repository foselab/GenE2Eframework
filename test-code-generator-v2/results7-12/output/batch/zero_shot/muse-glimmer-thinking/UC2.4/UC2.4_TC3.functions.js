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
  await dashboardPage.selectCity(0);
  await dashboardPage.selectCity(1);
  await expect(dashboardPage.citySelector).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Two or more cities selected correctly', true);
  }
};

export const step2 = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  await dashboardPage.selectKPI();
  await expect(dashboardPage.kpiSelector).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Invalid KPI selection attempted', true);
  }
};

export const step3 = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  await dashboardPage.waitForResults(5000);
  const result = await dashboardPage.verifyKPIResults();
  await expect(result).toBeFalsy({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Request does not proceed and error shown', true);
  }
};