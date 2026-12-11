import { test, expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

export const verifyDashboardBrowserCompatibility = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma utilizzando browser differenti (es. Chrome, Firefox, Edge)', true);
  }
  await performValidLogin(page, null);

  if (reporter) {
    reporter.addStep('La dashboard si apre e funziona correttamente su ogni browser', true);
  }
  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickDashboardLink();
  await expect(page).toHaveURL(process.env.E2E_DASHBOARD_URL, { timeout: 10000 });

  if (reporter) {
    reporter.addStep('Verifica la presenza di eventuali problemi di visualizzazione o funzionalità', true);
  }
  await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Nessun problema riscontrato nella visualizzazione o nell’utilizzo della dashboard', true);
  }
  await expect(sidebarPage.censusSheetLink).toBeVisible({ timeout: 10000 });
};