import { test, expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

export const openDashboardOnMobileDevice = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma tramite smartphone o tablet', true);
  }
  await performValidLogin(page, null);

  if (reporter) {
    reporter.addStep('La dashboard si adatta allo schermo del dispositivo mobile', true);
  }
  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickDashboardLink();
  await expect(page).toHaveURL(process.env.E2E_DASHBOARD_URL, { timeout: 10000 });

  if (reporter) {
    reporter.addStep('Verifica la navigazione e l’accesso alle funzionalità principali', true);
  }
  await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Tutte le funzioni sono accessibili e utilizzabili anche su dispositivi mobili', true);
  }
  await expect(sidebarPage.censusSheetLink).toBeVisible({ timeout: 10000 });
};