import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

export const selectValidSearchParameters = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);

  await dashboardPage.selectComune(0);
  await dashboardPage.selectPod('SI');
  await dashboardPage.selectPanels('SI');
  await dashboardPage.selectLights('SI');

  await expect(dashboardPage.comuniDropdown).not.toHaveValue('', { timeout: 10000 });
  await expect(dashboardPage.podSelector).toHaveValue('on', { timeout: 10000 });
  await expect(dashboardPage.panelsSelector).toHaveValue('on', { timeout: 10000 });
  await expect(dashboardPage.lightsSelector).toHaveValue('on', { timeout: 10000 });

  if (reporter) {
    reporter.addStep('Il comune e i parametri POD, pannelli e punti luce sono selezionati', true);
  }
};

export const confirmSearch = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);

  await dashboardPage.applySearch();
  await page.waitForLoadState('networkidle', { timeout: 20000 });

  await expect.poll(() => dashboardPage.hasResults(), { timeout: 20000 }).toBe(true);

  if (reporter) {
    reporter.addStep('La mappa è aggiornata con gli impianti di illuminazione trovati', true);
  }
};

export const viewIlluminationDetails = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);

  await expect(dashboardPage.resultsCluster.first()).toBeVisible({ timeout: 10000 });
  await expect.poll(() => dashboardPage.getResultsCount(), { timeout: 10000 }).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep('I dettagli degli impianti di illuminazione sono visualizzati sulla mappa', true);
  }
};
