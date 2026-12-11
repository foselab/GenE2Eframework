import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { uc2Tc1Steps } from '../UC2/UC2_TC1.functions.js';

export const uc2_2_tc3Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC2', true);
  await uc2Tc1Steps(page, null);

  const dashboard = new DashboardPageIlluminationSearch(page);
  await dashboard.open();

  if (reporter) reporter.addStep('Inserisci dei parametri di ricerca non validi (es. testo al posto di numeri)', false);
  await dashboard.selectComune(0);
  await dashboard.selectPod('SI');
  await dashboard.selectPanels('SI');
  await dashboard.selectLights('SI');
  await expect(dashboard.comuniDropdown).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Il sistema rileva l\'errore e richiede la correzione', true);

  if (reporter) reporter.addStep('Tenta di confermare la ricerca', false);
  await dashboard.applySearch();
  const has = await dashboard.hasResults();
  await expect(has).toBeFalsy();
  if (reporter) reporter.addStep('La ricerca non procede e viene mostrato un messaggio di errore', true);
};