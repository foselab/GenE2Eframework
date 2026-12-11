import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

export const selectValidSearchParameters = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);

  if (reporter) {
    reporter.addStep('Seleziona un comune e dei parametri di ricerca validi', true);
  }

  await dashboardPage.selectComune(0);
  await dashboardPage.selectPod('SI');
  await dashboardPage.selectPanels('SI');
  await dashboardPage.selectLights('SI');

  await expect(dashboardPage.applyGeomapButton).toBeVisible({ timeout: 10000 });
};

export const confirmSearch = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);

  if (reporter) {
    reporter.addStep('Conferma la ricerca', true);
  }

  await dashboardPage.applySearch();
  await page.waitForLoadState('networkidle', { timeout: 20000 });

  await expect(dashboardPage.mapText).toBeVisible({ timeout: 10000 });
};

export const viewIlluminationDetails = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);

  if (reporter) {
    reporter.addStep('Visualizza i dettagli degli impianti di illuminazione', true);
  }

  const resultsCount = await dashboardPage.getResultsCount();
  await expect(dashboardPage.mapText).toBeVisible({ timeout: 10000 });
};