import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

export const selectMultipleCities = async (page, reporter) => {
  const dashboard = new DashboardPageBenchmarkingKpi(page);
  await dashboard.open();
  await expect(dashboard.citySelector).toBeVisible({ timeout: 10000 });

  await dashboard.selectCity(0);
  await dashboard.selectCity(1);

  await expect(dashboard.citySelector).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('I comuni vengono selezionati correttamente', true);
  }
};

export const selectValidKPI = async (page, reporter) => {
  const dashboard = new DashboardPageBenchmarkingKpi(page);
  await dashboard.waitForKPISelectorVisible();
  await expect(dashboard.kpiSelector).toBeVisible({ timeout: 10000 });

  await dashboard.selectKPI();

  await expect(dashboard.kpiSelector).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Il KPI viene accettato', true);
  }
};

export const confirmRequestAndVerifyChart = async (page, reporter) => {
  const dashboard = new DashboardPageBenchmarkingKpi(page);
  const result = await dashboard.applyKPIAndVerify(5000);

  await expect(dashboard.chartContainer).toBeVisible({ timeout: 10000 });

  if (result) {
    if (reporter) {
      reporter.addStep('Il grafico con il confronto desiderato viene visualizzato', true);
    }
  } else {
    throw new Error('Grafico non visualizzato');
  }
};