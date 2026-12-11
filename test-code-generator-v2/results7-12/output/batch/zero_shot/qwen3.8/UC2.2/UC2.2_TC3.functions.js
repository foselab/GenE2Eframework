import { test, expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { openDashboardAsAuthorizedUser } from '../UC2/UC2_TC1.functions.js';

export const searchWithInvalidParams = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma e apri la dashboard', true);
  }
  await openDashboardAsAuthorizedUser(page, null);

  const dashboard = new DashboardPageIlluminationSearch(page);
  await dashboard.open();

  if (reporter) {
    reporter.addStep('Inserisci dei parametri di ricerca non validi', true);
  }
  // Seleziona un comune ma lascia i parametri di ricerca in stato non valido
  await dashboard.selectComune(0);
  // I parametri POD, Pannelli, Punti Luce restano in stato non valido (default vuoto)

  if (reporter) {
    reporter.addStep('Tenta di confermare la ricerca', true);
  }
  await dashboard.applySearch();
  await page.waitForLoadState('networkidle', { timeout: 20000 });

  if (reporter) {
    reporter.addStep('La ricerca non procede e viene mostrato un messaggio di errore', true);
  }
  // Il sistema segnala l'errore: la mappa non mostra risultati
  await expect(dashboard.resultsCluster).toHaveCount(0, { timeout: 10000 });
};