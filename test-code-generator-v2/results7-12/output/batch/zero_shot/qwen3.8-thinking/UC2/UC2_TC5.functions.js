import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { step1_fillCredentials, step2_clickLogin, step3_verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const step1_loginOnMobile = async (page, reporter) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await step1_fillCredentials(page, null);
  await step2_clickLogin(page, null);
  await step3_verifySuccess(page, null);
  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickDashboardLink();
  await expect(page).toHaveURL(process.env.E2E_DASHBOARD_URL, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('La dashboard si adatta allo schermo del dispositivo mobile', true);
  }
};

export const step2_verifyMobileFunctionality = async (page, reporter) => {
  const sidebarPage = new SidebarPage(page);
  await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });
  await expect(sidebarPage.censusSheetLink).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Tutte le funzioni sono accessibili e utilizzabili anche su dispositivi mobili', true);
  }
};