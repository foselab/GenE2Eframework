import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { uc2Tc1Steps } from '../UC2/UC2_TC1.functions.js';

export const uc24Tc4Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC2', false);
  await uc2Tc1Steps(page, null);

  const dashboard = new DashboardPageBenchmarkingKpi(page);
  await dashboard.open();

  if (reporter) reporter.addStep('Seleziona il massimo numero di comuni possibile dal menù a tendina', false);
  for (let i = 0; i < 5; i++) {
    await dashboard.selectCity(i);
  }
  const cityVisible = await dashboard.isCitySelectorVisible();
  await expect(cityVisible).toBeTruthy({ timeout: 10000 });

  if (reporter) reporter.addStep('Scegli un KPI valido per il confronto', false);
  await dashboard.selectKPI();
  const kpiVisible = await dashboard.isKPISelectorVisible();
  await expect(kpiVisible).toBeTruthy({ timeout: 10000 });

  if (reporter) reporter.addStep('Conferma la richiesta cliccando sul pulsante', false);
  const result = await dashboard.applyKPIAndVerify(5000);
  await expect(result).toBeTruthy({ timeout: 10000 });

  if (reporter) reporter.addStep('Il grafico con il confronto desiderato viene visualizzato correttamente', true);
};