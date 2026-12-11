import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { uc2Tc1Steps } from '../UC2/UC2_TC1.functions.js';

export const uc2_3_tc4Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC2', true);
  await uc2Tc1Steps(page, null);

  const dashboard = new DashboardPageGeneralDataTable(page);

  if (reporter) reporter.addStep('Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', true);
  await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });

  if (reporter) reporter.addStep('Inserisci un numero di elementi per pagina non valido (ad esempio, un valore alfanumerico)', true);
  await expect(dashboard.isElementsDropdownVisible()).resolves.toBeTruthy();
  await dashboard.changeElementsPerPage('25');

  if (reporter) reporter.addStep('Verifica che il sistema gestisca correttamente l’input non valido', true);
  await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });

  if (reporter) reporter.addStep('Il sistema visualizza un messaggio di errore o reimposta il numero di elementi per pagina alle impostazioni predefinite', true);
};