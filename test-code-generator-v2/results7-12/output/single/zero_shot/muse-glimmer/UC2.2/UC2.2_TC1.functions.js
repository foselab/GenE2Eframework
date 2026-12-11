import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

export const selectValidSearchParameters = async (page, reporter) => {
  const dashboard = new DashboardPageIlluminationSearch(page);
  await expect(dashboard.comuniDropdown).toBeVisible({ timeout: 10000 });
  await dashboard.selectComune(0);
  await dashboard.selectPod('SI');
  await dashboard.selectPanels('SI');
  await dashboard.selectLights('SI');
  if (reporter) {
    reporter.addStep('I parametri vengono accettati', true);
  }
};

export const confirmSearch = async (page, reporter) => {
  const dashboard = new DashboardPageIlluminationSearch(page);
  await dashboard.applySearch();
  await page.waitForLoadState('networkidle');
  await expect(dashboard.mapText).toBeVisible({ timeout: 10000 });
  await expect(dashboard.resultsCluster.first()).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La mappa si aggiorna con gli impianti di illuminazione trovati', true);
  }
};

export const viewIlluminationDetails = async (page, reporter) => {
  const dashboard = new DashboardPageIlluminationSearch(page);
  await expect(dashboard.mapText).toBeVisible({ timeout: 10000 });
  const hasResults = await dashboard.hasResults();
  await expect(hasResults).toBeTruthy();
  if (reporter) {
    reporter.addStep('Le informazioni vengono visualizzate correttamente', true);
  }
};