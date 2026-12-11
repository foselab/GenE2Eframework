import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { step1_fillCredentials, step2_clickLogin, step3_verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const step1_loginAndVerifyHome = async (page, reporter) => {
  await step1_fillCredentials(page, null);
  await step2_clickLogin(page, null);
  await step3_verifySuccess(page, null);
  await expect(page).toHaveURL(process.env.E2E_HOME_URL, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('La home page della piattaforma è visibile', true);
  }
};

export const step2_navigateToDashboard = async (page, reporter) => {
  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickDashboardLink();
  await expect(page).toHaveURL(process.env.E2E_DASHBOARD_URL, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('La sezione della dashboard si apre correttamente', true);
  }
};