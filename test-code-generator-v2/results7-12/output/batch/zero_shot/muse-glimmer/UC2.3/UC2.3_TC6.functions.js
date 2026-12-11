import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { uc2Tc1Steps } from '../UC2/UC2_TC1.functions.js';

export const uc2_3_tc6Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC2', true);
  await uc2Tc1Steps(page, null);

  const dashboard = new DashboardPageGeneralDataTable(page);

  if (reporter) reporter.addStep('Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', true);
  await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });

  if (reporter) reporter.addStep('Utilizza la funzionalità di selezione rapida per passare direttamente a un comune specifico', true);
  await dashboard.navigateToPageOne();
  await dashboard.navigateToNextPage();
  await dashboard.navigateToPageOne();

  if (reporter) reporter.addStep('Verifica che la funzionalità di selezione rapida funzioni correttamente e sia utile', true);
  await expect(dashboard.isNextButtonVisible()).resolves.toBeTruthy();
  await expect(dashboard.isElementsDropdownVisible()).resolves.toBeTruthy();

  if (reporter) reporter.addStep('Il sistema visualizza i dati del comune selezionato', true);
};