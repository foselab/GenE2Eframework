import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { uc2Tc1Steps } from '../UC2/UC2_TC1.functions.js';

export const uc24Tc2Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC2', false);
  await uc2Tc1Steps(page, null);

  const dashboard = new DashboardPageBenchmarkingKpi(page);
  await dashboard.open();

  if (reporter) reporter.addStep('Seleziona un solo comune dal menù a tendina', false);
  await dashboard.selectCity(0);
  const cityVisible = await dashboard.isCitySelectorVisible();
  await expect(cityVisible).toBeTruthy({ timeout: 10000 });

  if (reporter) reporter.addStep('Scegli un KPI valido per il confronto', false);
  await dashboard.selectKPI();

  if (reporter) reporter.addStep('Tenta di confermare la richiesta cliccando sul pulsante', false);
  const result = await dashboard.applyKPIAndVerify(5000);
  await expect(result).toBeFalsy({ timeout: 10000 });

  if (reporter) reporter.addStep('La richiesta non procede e viene mostrato un messaggio di errore', true);
};