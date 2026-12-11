import { test, expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { openDashboardAsAuthorizedUser } from '../UC2/UC2_TC1.functions.js';

export const selectCitiesAndInvalidKpiAndVerifyError = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma e apri la dashboard', true);
  }
  await openDashboardAsAuthorizedUser(page, null);

  const dashboardPage = new DashboardPageBenchmarkingKpi(page);
  await dashboardPage.open();

  if (reporter) {
    reporter.addStep('Seleziona due o più comuni dal menù a tendina', true);
  }
  await dashboardPage.selectCity(0);
  await dashboardPage.selectCity(1);

  if (reporter) {
    reporter.addStep('Scegli un KPI non disponibile o non valido per il confronto', true);
  }
  await dashboardPage.selectKPI();

  if (reporter) {
    reporter.addStep('Tenta di confermare la richiesta cliccando sul pulsante', true);
  }
  const resultsVisible = await dashboardPage.applyKPIAndVerify(5000);
  expect(resultsVisible, { timeout: 10000 }).toBe(false);
};