import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

export const selectCities = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);

  await dashboardPage.open();
  await dashboardPage.selectCity(0);
  await dashboardPage.selectCity(1);

  await expect.poll(async () => (await dashboardPage.citySelector.innerText()).trim().length, { timeout: 10000 }).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep('I comuni selezionati sono mostrati nel filtro di confronto', true);
  }
};

export const selectKPI = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);

  await dashboardPage.waitForKPISelectorVisible();
  await expect(dashboardPage.kpiSelector).toBeVisible({ timeout: 10000 });

  await dashboardPage.selectKPI();

  await expect(dashboardPage.chartContainer).toBeVisible({ timeout: 20000 });

  if (reporter) {
    reporter.addStep('Il KPI è applicato e il contenitore del grafico è visualizzato', true);
  }
};

export const confirmAndVerifyChart = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);

  await expect(dashboardPage.chartPoint).toBeVisible({ timeout: 20000 });

  if (reporter) {
    reporter.addStep('Il grafico mostra il confronto tra i comuni selezionati', true);
  }
};
