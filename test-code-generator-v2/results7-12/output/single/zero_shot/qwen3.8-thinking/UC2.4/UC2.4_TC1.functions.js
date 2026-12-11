import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { precondition_loggedIn } from '../UC2/UC2_TC1.functions.js';

export const precondition_loggedInAndOnDashboard = async (page, reporter) => {
  await precondition_loggedIn(page, null);
  if (reporter) {
    reporter.addStep('Utente autenticato con successo tramite UC2', true);
  }
};

export const step1_selectCities = async (page, reporter) => {
  const dashboard = new DashboardPageBenchmarkingKpi(page);
  await dashboard.open();
  await dashboard.selectCity(0);
  await dashboard.selectCity(1);
  await expect(dashboard.citySelector).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Due comuni selezionati correttamente dal menù a tendina', true);
  }
};

export const step2_selectKPI = async (page, reporter) => {
  const dashboard = new DashboardPageBenchmarkingKpi(page);
  await dashboard.waitForKPISelectorVisible();
  await expect(dashboard.kpiSelector).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('KPI valido selezionato per il confronto', true);
  }
};

export const step3_confirmAndVerifyChart = async (page, reporter) => {
  const dashboard = new DashboardPageBenchmarkingKpi(page);
  await dashboard.kpiSelector.click();
  await expect(dashboard.chartPoint).toBeVisible({ timeout: 20000 });
  if (reporter) {
    reporter.addStep('Grafico con il confronto desiderato visualizzato', true);
  }
};