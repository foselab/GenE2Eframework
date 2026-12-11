import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

export const selectCities = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);

  if (reporter) {
    reporter.addStep('Seleziona due o più comuni dal menù a tendina', true);
  }

  await dashboardPage.selectCity(0);
  await dashboardPage.selectCity(1);

  if (reporter) {
    reporter.addStep('I comuni vengono selezionati correttamente', true);
  }
};

export const selectKPI = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);

  if (reporter) {
    reporter.addStep('Scegli un KPI valido per il confronto', true);
  }

  await dashboardPage.selectKPI();

  if (reporter) {
    reporter.addStep('Il KPI viene accettato', true);
  }
};

export const confirmAndVerifyChart = async (page, reporter) => {
  const dashboardPage = new DashboardPageBenchmarkingKpi(page);

  if (reporter) {
    reporter.addStep('Conferma la richiesta cliccando sul pulsante', true);
  }

  await dashboardPage.applyKPIAndVerify(5000);

  if (reporter) {
    reporter.addStep('Il grafico con il confronto desiderato viene visualizzato', true);
  }
};