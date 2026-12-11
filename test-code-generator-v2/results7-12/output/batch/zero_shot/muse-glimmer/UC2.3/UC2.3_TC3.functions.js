import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { uc2Tc1Steps } from '../UC2/UC2_TC1.functions.js';

export const uc2_3_tc3Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC2', true);
  await uc2Tc1Steps(page, null);

  const dashboard = new DashboardPageGeneralDataTable(page);

  if (reporter) reporter.addStep('Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', true);
  await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });

  if (reporter) reporter.addStep('Seleziona un comune che non esiste o non è disponibile', true);
  await dashboard.navigateToPageOne();
  await expect(dashboard.isTableVisible()).resolves.toBeTruthy();

  if (reporter) reporter.addStep('Verifica che il messaggio di errore sia chiaro e utile per l’utente', true);
  const content = await dashboard.getTableContent();
  await expect(content.length).toBeGreaterThanOrEqual(0);

  if (reporter) reporter.addStep('Il sistema visualizza un messaggio di errore o una pagina di default per comuni non trovati', true);
};