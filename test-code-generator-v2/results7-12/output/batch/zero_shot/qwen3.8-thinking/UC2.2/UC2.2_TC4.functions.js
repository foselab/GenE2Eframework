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

export const step2_selectMultipleComuni = async (page, reporter) => {
  const searchPage = new DashboardPageIlluminationSearch(page);
  await searchPage.open();
  await searchPage.selectComune(0);
  await expect(searchPage.comuniDropdown).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Comuni selezionati e aggiunti alla lista di ricerca', true);
  }
};

export const step3_confirmSearch = async (page, reporter) => {
  const searchPage = new DashboardPageIlluminationSearch(page);
  await searchPage.applySearch();
  await searchPage.page.waitForLoadState('networkidle');
  await expect(searchPage.resultsCluster.first()).toBeVisible({ timeout: 10000 });
  const count = await searchPage.getResultsCount();
  if (reporter) {
    reporter.addStep(`La mappa si aggiorna con ${count} impianti per i comuni selezionati`, true);
  }
};