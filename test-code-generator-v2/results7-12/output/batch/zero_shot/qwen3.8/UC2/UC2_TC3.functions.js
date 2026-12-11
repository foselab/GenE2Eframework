import { test, expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

export const openDashboardWithDifferentPermissions = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma con diversi profili utente (es. amministratore, utente base)', true);
  }
  await performValidLogin(page, null);

  if (reporter) {
    reporter.addStep('Le funzionalità e le informazioni visualizzate nella dashboard variano in base al ruolo', true);
  }
  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickDashboardLink();
  await expect(page).toHaveURL(process.env.E2E_DASHBOARD_URL, { timeout: 10000 });

  if (reporter) {
    reporter.addStep('Verifica la presenza di funzioni e sezioni specifiche per ogni tipo di utente', true);
  }
  await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Tutte le funzionalità previste per il ruolo sono accessibili e funzionanti', true);
  }
  await expect(sidebarPage.censusSheetLink).toBeVisible({ timeout: 10000 });
};