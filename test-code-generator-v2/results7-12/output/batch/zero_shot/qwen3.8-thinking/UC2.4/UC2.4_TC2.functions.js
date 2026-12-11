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

export const step2_selectOneCity = async (page, reporter) => {
  const benchmarkingPage = new DashboardPageBenchmarkingKpi(page);
  await expect(benchmarkingPage.citySelector).toBeVisible({ timeout: 10000 });
  await benchmarkingPage.selectCity(0);
  if (reporter) {
    reporter.addStep('Un solo comune selezionato dal menù a tendina', true);
  }
};

export const step3_trySelectKPI = async (page, reporter) => {
  const benchmarkingPage = new DashboardPageBenchmarkingKpi(page);
  await benchmarkingPage.selectKPI();
  if (reporter) {
    reporter.addStep('Tentativo di selezione KPI con un solo comune selezionato', true);
  }
};

export const step4_verifyError = async (page, reporter) => {
  const benchmarkingPage = new DashboardPageBenchmarkingKpi(page);
  await expect(benchmarkingPage.chartContainer).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Richiesta non proceduta: il grafico non è stato visualizzato', true);
  }
};