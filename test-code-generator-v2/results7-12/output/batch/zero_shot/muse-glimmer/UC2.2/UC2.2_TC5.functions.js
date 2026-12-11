import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { uc2Tc1Steps } from '../UC2/UC2_TC1.functions.js';

export const uc2_2_tc5Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC2', true);
  await uc2Tc1Steps(page, null);

  const dashboard = new DashboardPageIlluminationSearch(page);
  await dashboard.open();

  if (reporter) reporter.addStep('Seleziona il massimo numero di parametri disponibili', false);
  await dashboard.selectComune(0);
  await dashboard.selectPod('SI');
  await dashboard.selectPanels('SI');
  await dashboard.selectLights('SI');
  await expect(dashboard.comuniDropdown).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Tutti i parametri vengono accettati', true);

  if (reporter) reporter.addStep('Conferma la ricerca', false);
  await dashboard.applySearch();
  await expect(dashboard.mapText).toBeVisible({ timeout: 10000 });
  const has = await dashboard.hasResults();
  await expect(has).toBeTruthy();
  if (reporter) reporter.addStep('La mappa si aggiorna con gli impianti di illuminazione trovati in base a tutti i parametri', true);
};