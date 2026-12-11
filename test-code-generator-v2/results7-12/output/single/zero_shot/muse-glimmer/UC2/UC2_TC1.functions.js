import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { insertCredentials, clickLogin, verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const accessPlatformAsRegisteredUser = async (page, reporter) => {
  await insertCredentials(page, null);
  await clickLogin(page, null);
  await verifySuccess(page, null);

  await expect(page).toHaveURL(new RegExp(process.env.E2E_HOME_URL), { timeout: 10000 });

  if (reporter) {
    reporter.addStep('La home page della piattaforma è visibile', true);
  }
};

export const selectDashboardMenu = async (page, reporter) => {
  const sidebar = new SidebarPage(page);
  await sidebar.clickDashboardLink();

  await expect(page).toHaveURL(new RegExp(process.env.E2E_DASHBOARD_URL), { timeout: 10000 });

  if (reporter) {
    reporter.addStep('La sezione della dashboard si apre correttamente', true);
  }
};