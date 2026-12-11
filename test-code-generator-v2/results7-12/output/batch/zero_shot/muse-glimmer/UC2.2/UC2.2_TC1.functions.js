import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { uc2Tc1Steps } from '../UC2/UC2_TC1.functions.js';

export const uc2_2_tc1Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC2', true);
  await uc2Tc1Steps(page, null);

  const dashboard = new DashboardPageIlluminationSearch(page);
  await dashboard.open();

  if (reporter) reporter.addStep('Seleziona un comune e dei parametri di ricerca validi', false);
  await dashboard.selectComune(0);
  await dashboard.selectPod('SI');
  await dashboard.selectPanels('SI');
  await dashboard.selectLights('SI');
  await expect(dashboard.comuniDropdown).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('I parametri vengono accettati', true);

  if (reporter) reporter.addStep('Conferma la ricerca', false);
  await dashboard.applySearch();
  await expect(dashboard.mapText).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('La mappa si aggiorna con gli impianti di illuminazione trovati', true);

  if (reporter) reporter.addStep('Visualizza i dettagli degli impianti di illuminazione', false);
  const has = await dashboard.hasResults();
  await expect(has).toBeTruthy();
  const count = await dashboard.getResultsCount();
  await expect(count).toBeGreaterThan(0);
  if (reporter) reporter.addStep('Le informazioni vengono visualizzate correttamente', true);
};