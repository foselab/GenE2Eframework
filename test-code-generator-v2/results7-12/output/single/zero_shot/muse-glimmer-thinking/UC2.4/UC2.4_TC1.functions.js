import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { accessPlatformAsRegisteredUser, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

export const performPrecondition = async (page, reporter) => {
  await accessPlatformAsRegisteredUser(page, null);
  await selectDashboardMenu(page, null);
};

export const selectCities = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  await expect(dashboardPage.citySelector).toBeVisible({ timeout: 10000 });
  await dashboardPage.selectCity(0);
  await dashboardPage.selectCity(1);
  if (reporter) {
    reporter.addStep('Due comuni selezionati dal menù a tendina', true);
  }
};

export const chooseKPI = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  await dashboardPage.waitForKPISelectorVisible();
  await expect(dashboardPage.kpiSelector).toBeVisible({ timeout: 10000 });
  await dashboardPage.selectKPI();
  if (reporter) {
    reporter.addStep('KPI valido selezionato per il confronto', true);
  }
};

export const confirmAndVerifyChart = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  await expect(dashboardPage.chartContainer).toBeVisible({ timeout: 10000 });
  await expect(dashboardPage.chartPoint).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Grafico di benchmarking visualizzato', true);
  }
};