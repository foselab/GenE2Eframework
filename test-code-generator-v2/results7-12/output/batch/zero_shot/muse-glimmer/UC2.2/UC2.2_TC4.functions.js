import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { uc2Tc1Steps } from '../UC2/UC2_TC1.functions.js';

export const uc2_2_tc4Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC2', true);
  await uc2Tc1Steps(page, null);

  const dashboard = new DashboardPageIlluminationSearch(page);
  await dashboard.open();

  if (reporter) reporter.addStep('Seleziona più comuni', false);
  await dashboard.selectComune(0);
  await dashboard.selectComune(1);
  await expect(dashboard.comuniDropdown).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('I comuni vengono aggiunti alla lista di ricerca', true);

  if (reporter) reporter.addStep('Conferma la ricerca', false);
  await dashboard.applySearch();
  await expect(dashboard.mapText).toBeVisible({ timeout: 10000 });
  const has = await dashboard.hasResults();
  await expect(has).toBeTruthy();
  if (reporter) reporter.addStep('La mappa si aggiorna con gli impianti di illuminazione trovati per tutti i comuni selezionati', true);
};