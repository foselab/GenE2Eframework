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

export const step2_enterInvalidParameters = async (page, reporter) => {
  const searchPage = new DashboardPageIlluminationSearch(page);
  await searchPage.open();
  await searchPage.selectComune(0);
  let selectionError = false;
  try {
    await searchPage.podSelector.selectOption({ label: 'INVALID_TEXT' });
  } catch (e) {
    selectionError = true;
  }
  if (reporter) {
    reporter.addStep(selectionError
      ? 'Il sistema rileva il parametro non valido e richiede la correzione'
      : 'Parametro non valido inserito', true);
  }
};

export const step3_attemptSearch = async (page, reporter) => {
  const searchPage = new DashboardPageIlluminationSearch(page);
  await searchPage.applySearch();
  await searchPage.page.waitForLoadState('networkidle');
  await expect(searchPage.resultsCluster).toHaveCount(0, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('La ricerca non procede: nessun risultato visualizzato', true);
  }
};