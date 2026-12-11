import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { step1_loginAndVerifyHome, step2_navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

export const step1_precondition = async (page, reporter) => {
  await step1_loginAndVerifyHome(page, null);
  await step2_navigateToDashboard(page, null);
  if (reporter) {
    reporter.addStep('Utente autenticato e dashboard aperta', true);
  }
};

export const step2_searchAndSelectCities = async (page, reporter) => {
  const benchmarkingPage = new DashboardPageBenchmarkingKpi(page);
  await expect(benchmarkingPage.citySelector).toBeVisible({ timeout: 10000 });
  await benchmarkingPage.selectCity(0);
  await benchmarkingPage.selectCity(1);
  if (reporter) {
    reporter.addStep('Comuni trovati e selezionati tramite la funzione di ricerca', true);
  }
};

export const step3_selectKPI = async (page, reporter) => {
  const benchmarkingPage = new DashboardPageBenchmarkingKpi(page);
  await benchmarkingPage.selectKPI();
  if (reporter) {
    reporter.addStep('KPI selezionato facilmente tramite la funzione di filtro', true);
  }
};

export const step4_verifyChart = async (page, reporter) => {
  const benchmarkingPage = new DashboardPageBenchmarkingKpi(page);
  await expect(benchmarkingPage.chartContainer).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Grafico con il confronto visualizzato in modo chiaro e intuitivo', true);
  }
};