import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { test, expect } from '@playwright/test';

export const selectComuneAndSearchParameters = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);
  await dashboardPage.selectComune();
  await dashboardPage.selectPod();
  await dashboardPage.selectPanels();
  await dashboardPage.selectLights();
  if (reporter) {
    reporter.addStep('I parametri vengono accettati', true);
  }
};

export const confirmSearch = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);
  await dashboardPage.applySearch();
  await expect(dashboardPage.mapText).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La mappa si aggiorna con gli impianti di illuminazione trovati', true);
  }
};

export const viewInstallationDetails = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);
  const resultsCount = await dashboardPage.getResultsCount();
  expect(resultsCount).toBeGreaterThan(0);
  if (reporter) {
    reporter.addStep('Le informazioni vengono visualizzate correttamente', true);
  }
};