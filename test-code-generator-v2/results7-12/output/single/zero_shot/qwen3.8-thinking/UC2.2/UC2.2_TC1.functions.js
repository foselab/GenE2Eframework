import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import {
  precondition_loggedIn,
  step1_verifyHomePage,
  step2_selectDashboard
} from '../UC2/UC2_TC1.functions.js';

export const precondition_loggedInAndOnDashboard = async (page, reporter) => {
  await precondition_loggedIn(page, null);
  await step1_verifyHomePage(page, null);
  await step2_selectDashboard(page, null);
  if (reporter) {
    reporter.addStep('Utente autenticato e dashboard aperta', true);
  }
};

export const step1_selectValidParameters = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);
  await dashboardPage.selectComune(0);
  await dashboardPage.selectPod('SI');
  await dashboardPage.selectPanels('SI');
  await dashboardPage.selectLights('SI');
  await expect(dashboardPage.applyGeomapButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Parametri di ricerca validi selezionati e accettati', true);
  }
};

export const step2_confirmSearch = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);
  await dashboardPage.applySearch();
  await page.waitForLoadState('networkidle', { timeout: 20000 });
  await expect(dashboardPage.resultsCluster.first()).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Mappa aggiornata con impianti di illuminazione trovati', true);
  }
};

export const step3_viewDetails = async (page, reporter) => {
  const dashboardPage = new DashboardPageIlluminationSearch(page);
  const firstResult = dashboardPage.resultsCluster.first();
  await expect(firstResult).toBeVisible({ timeout: 10000 });
  const text = await firstResult.innerText();
  if (reporter) {
    reporter.addStep(`Dettagli impianto visualizzati: ${text}`, true);
  }
};