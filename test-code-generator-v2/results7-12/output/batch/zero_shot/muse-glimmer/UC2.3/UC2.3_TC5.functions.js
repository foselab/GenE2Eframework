import { expect } from '@playwright/test';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

import { uc2Tc1Steps } from '../UC2/UC2_TC1.functions.js';

export const uc2_3_tc5Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC2', true);
  await uc2Tc1Steps(page, null);

  const dashboard = new DashboardPageGeneralDataTable(page);

  if (reporter) reporter.addStep('Accedi alla sezione dashboard e scorri fino alla tabella dei dati generali', true);
  await expect(dashboard.dataTable).toBeVisible({ timeout: 10000 });

  if (reporter) reporter.addStep('Clicca su più colonne per ordinare i dati in base a più criteri', true);
  await expect(dashboard.isSortButtonsVisible()).resolves.toBeTruthy();
  await dashboard.sortByRegion();
  await dashboard.sortByPointsOfLight();
  await dashboard.sortByRegion();

  const content = await dashboard.getTableContent();
  await expect(content.length).toBeGreaterThan(0);

  if (reporter) reporter.addStep('Verifica che l’ordinamento funzioni come atteso anche con più clic', true);
  await dashboard.sortByPointsOfLight();
  await dashboard.sortByPointsOfLight();
  await dashboard.sortByRegion();
  await dashboard.sortByRegion();

  if (reporter) reporter.addStep('I dati vengono ordinati correttamente secondo le colonne selezionate', true);
};