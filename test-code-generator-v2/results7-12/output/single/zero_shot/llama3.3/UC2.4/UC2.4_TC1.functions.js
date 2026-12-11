import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { test, expect } from '@playwright/test';

export const selectCities = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  await dashboardPage.openCitySelector();
  await dashboardPage.selectCityByIndex(0);
  await dashboardPage.selectCityByIndex(1);
  if (reporter) {
    reporter.addStep('I comuni vengono selezionati correttamente', true);
  }
};

export const selectKPI = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  await dashboardPage.selectKPI();
  if (reporter) {
    reporter.addStep('Il KPI viene accettato', true);
  }
};

export const verifyResults = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  const resultsVisible = await dashboardPage.applyKPIAndVerify();
  if (reporter) {
    reporter.addStep('Il grafico con il confronto desiderato viene visualizzato', resultsVisible);
  }
  return resultsVisible;
};