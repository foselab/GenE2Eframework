import { expect } from '@playwright/test';

import { DashboardPageBenchmarkingKpi } from '../../models/page_object_models/dashboard_page_benchmarking_kpi.js';

import { uc2Tc1Steps } from '../UC2/UC2_TC1.functions.js';

export const uc24Tc5Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC2', false);
  await uc2Tc1Steps(page, null);

  const dashboard = new DashboardPageBenchmarkingKpi(page);
  await dashboard.open();

  if (reporter) reporter.addStep('Utilizza la funzione di ricerca per trovare i comuni desiderati', false);
  await dashboard.openCitySelector();
  await dashboard.selectCityByIndex(0);
  await dashboard.selectCityByIndex(1);
  const cityVisible = await dashboard.isCitySelectorVisible();
  await expect(cityVisible).toBeTruthy({ timeout: 10000 });

  if (reporter) reporter.addStep('Seleziona il KPI desiderato tramite la funzione di filtro o ricerca', false);
  await dashboard.waitForKPISelectorVisible();
  await dashboard.selectKPI();
  const kpiVisible = await dashboard.isKPISelectorVisible();
  await expect(kpiVisible).toBeTruthy({ timeout: 10000 });

  if (reporter) reporter.addStep('Conferma la richiesta cliccando sul pulsante', false);
  const result = await dashboard.applyKPIAndVerify(5000);
  await expect(result).toBeTruthy({ timeout: 10000 });

  if (reporter) reporter.addStep('Il grafico con il confronto desiderato viene visualizzato in modo chiaro e intuitivo', true);
};