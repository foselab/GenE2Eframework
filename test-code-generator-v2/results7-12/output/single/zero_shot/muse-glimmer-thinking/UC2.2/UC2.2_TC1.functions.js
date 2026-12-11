import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

export const selectComuneAndValidParameters = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);
  await expect(dashboardPage.comuniDropdown).toBeVisible({ timeout: 10000 });
  await dashboardPage.selectComune(0);
  await dashboardPage.selectPod('SI');
  await dashboardPage.selectPanels('SI');
  await dashboardPage.selectLights('SI');
  await expect(dashboardPage.applyGeomapButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Comune e parametri di ricerca selezionati, parametri accettati', true);
  }
};

export const confirmSearch = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);
  await dashboardPage.applySearch();
  await page.waitForLoadState('networkidle');
  await expect(dashboardPage.mapText).toBeVisible({ timeout: 10000 });
  await expect(dashboardPage.resultsCluster.first()).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Ricerca confermata, mappa aggiornata con impianti trovati', true);
  }
};

export const viewIlluminationDetails = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);
  await expect(dashboardPage.mapText).toBeVisible({ timeout: 10000 });
  await expect(dashboardPage.resultsCluster.first()).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Dettagli impianti di illuminazione visualizzati correttamente', true);
  }
};