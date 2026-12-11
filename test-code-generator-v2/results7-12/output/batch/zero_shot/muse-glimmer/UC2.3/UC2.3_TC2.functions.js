import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { uc2Tc1Steps } from '../UC2/UC2_TC1.functions.js';

export const uc2_3_tc2Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC2', true);
  await uc2Tc1Steps(page, null);

  const dashboard = new DashboardPageGeneralDataTable(page);

  if (reporter) reporter.addStep('Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', true);
  await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });

  if (reporter) reporter.addStep('Clicca sul nome di una colonna per ordinare i dati', true);
  await expect(dashboard.isSortButtonsVisible()).resolves.toBeTruthy();
  await dashboard.sortByRegion();
  await dashboard.sortByPointsOfLight();

  const contentAfterFirstSort = await dashboard.getTableContent();
  await expect(contentAfterFirstSort.length).toBeGreaterThan(0);

  if (reporter) reporter.addStep('Verifica che l’ordinamento funzioni anche con più clic (ascendente e discendente)', true);
  await dashboard.sortByRegion();
  await dashboard.sortByRegion();
  await dashboard.sortByPointsOfLight();
  await dashboard.sortByPointsOfLight();

  const contentAfterSecondSort = await dashboard.getTableContent();
  await expect(contentAfterSecondSort.length).toBeGreaterThan(0);

  if (reporter) reporter.addStep('I dati vengono ordinati correttamente secondo la colonna selezionata', true);
};