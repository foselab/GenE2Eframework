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

export const step2_selectMaxCities = async (page, reporter) => {
  const benchmarkingPage = new DashboardPageBenchmarkingKpi(page);
  await expect(benchmarkingPage.citySelector).toBeVisible({ timeout: 10000 });
  await benchmarkingPage.selectCity(0);
  await benchmarkingPage.selectCity(1);
  await benchmarkingPage.selectCity(2);
  await benchmarkingPage.selectCity(3);
  await benchmarkingPage.selectCity(4);
  if (reporter) {
    reporter.addStep('Massimo numero di comuni selezionati senza errori', true);
  }
};

export const step3_selectKPI = async (page, reporter) => {
  const benchmarkingPage = new DashboardPageBenchmarkingKpi(page);
  await benchmarkingPage.selectKPI();
  if (reporter) {
    reporter.addStep('KPI valido accettato per il confronto', true);
  }
};

export const step4_verifyChart = async (page, reporter) => {
  const benchmarkingPage = new DashboardPageBenchmarkingKpi(page);
  await expect(benchmarkingPage.chartContainer).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Grafico con il confronto desiderato visualizzato correttamente', true);
  }
};