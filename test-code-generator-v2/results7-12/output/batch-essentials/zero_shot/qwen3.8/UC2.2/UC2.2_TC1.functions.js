import { test, expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { openDashboardAsAuthorizedUser } from '../UC2/UC2_TC1.functions.js';

export const searchIlluminationWithValidParams = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma e apri la dashboard', true);
  }
  await openDashboardAsAuthorizedUser(page, null);

  const dashboard = new DashboardPageIlluminationSearch(page);
  await dashboard.open();

  if (reporter) {
    reporter.addStep('Seleziona un comune e dei parametri di ricerca validi', true);
  }
  await dashboard.selectComune(0);
  await dashboard.selectPod('SI');
  await dashboard.selectPanels('SI');
  await dashboard.selectLights('SI');

  if (reporter) {
    reporter.addStep('Conferma la ricerca', true);
  }
  await dashboard.applySearch();
  await page.waitForLoadState('networkidle', { timeout: 20000 });

  if (reporter) {
    reporter.addStep('La mappa si aggiorna con gli impianti di illuminazione trovati', true);
  }
  await expect(dashboard.mapText).toBeVisible({ timeout: 10000 });
  await expect(dashboard.resultsCluster.first()).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Visualizza i dettagli degli impianti di illuminazione', true);
  }
  const count = await dashboard.getResultsCount();
  if (reporter) {
    reporter.addStep(`Le informazioni vengono visualizzate correttamente (risultati: ${count})`, true);
  }
};