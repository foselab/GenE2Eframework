import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { step1_fillCredentials, step2_clickLogin, step3_verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const step1_loginAndOpenDashboard = async (page, reporter) => {
  await step1_fillCredentials(page, null);
  await step2_clickLogin(page, null);
  await step3_verifySuccess(page, null);
  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickDashboardLink();
  await expect(page).toHaveURL(process.env.E2E_DASHBOARD_URL, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('La dashboard si apre e funziona correttamente su ogni browser', true);
  }
};

export const step2_verifyNoDisplayIssues = async (page, reporter) => {
  const sidebarPage = new SidebarPage(page);
  await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });
  await expect(sidebarPage.censusSheetLink).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Nessun problema riscontrato nella visualizzazione o nell\'utilizzo della dashboard', true);
  }
};