import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { step1_loginAndVerifyHome, step2_navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

export const step1_precondition = async (page, reporter) => {
  await step1_loginAndVerifyHome(page, null);
  await step2_navigateToDashboard(page, null);
  if (reporter) {
    reporter.addStep('Utente autenticato e dashboard aperta', true);
  }
};

export const step2_selectValidParameters = async (page, reporter) => {
  const searchPage = new DashboardPageIlluminationSearch(page);
  await searchPage.open();
  await searchPage.selectComune(0);
  await searchPage.selectPod('SI');
  await searchPage.selectPanels('SI');
  await searchPage.selectLights('SI');
  if (reporter) {
    reporter.addStep('Comune e parametri di ricerca validi selezionati', true);
  }
};

export const step3_confirmSearch = async (page, reporter) => {
  const searchPage = new DashboardPageIlluminationSearch(page);
  await searchPage.applySearch();
  await searchPage.page.waitForLoadState('networkidle');
  await expect(searchPage.resultsCluster.first()).toBeVisible({ timeout: 10000 });
  const count = await searchPage.getResultsCount();
  if (reporter) {
    reporter.addStep(`La mappa si aggiorna con ${count} impianti di illuminazione trovati`, true);
  }
};

export const step4_viewDetails = async (page, reporter) => {
  const searchPage = new DashboardPageIlluminationSearch(page);
  await expect(searchPage.mapText).toBeVisible({ timeout: 10000 });
  await expect(searchPage.resultsCluster.first()).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Le informazioni sugli impianti di illuminazione sono visualizzate correttamente', true);
  }
};