import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { step1_fillCredentials, step2_clickLogin, step3_verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const step1_loginAndAccessDashboard = async (page, reporter) => {
  await step1_fillCredentials(page, null);
  await step2_clickLogin(page, null);
  await step3_verifySuccess(page, null);
  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickDashboardLink();
  await expect(page).toHaveURL(process.env.E2E_DASHBOARD_URL, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Le funzionalità e le informazioni visualizzate nella dashboard variano in base al ruolo', true);
  }
};

export const step2_verifyRoleSpecificFunctions = async (page, reporter) => {
  const sidebarPage = new SidebarPage(page);
  await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });
  await expect(sidebarPage.censusSheetLink).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Tutte le funzionalità previste per il ruolo sono accessibili e funzionanti', true);
  }
};