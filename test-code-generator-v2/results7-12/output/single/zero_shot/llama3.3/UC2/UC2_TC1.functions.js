import { loginWithValidCredentials, verifyLoginSuccess } from '../UC1/UC1_TC1.functions.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { test, expect } from '@playwright/test';

export const openDashboard = async (page, reporter) => {
  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickDashboardLink();
  if (reporter) {
    reporter.addStep('Seleziona la voce di menù relativa alla dashboard', true);
  }
  await expect(page).toHaveURL(process.env.E2E_DASHBOARD_URL, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('La sezione della dashboard si apre correttamente', true);
  }
};

export const loginAndOpenDashboard = async (page, reporter) => {
  await loginWithValidCredentials(page, reporter);
  await verifyLoginSuccess(page, reporter);
  await openDashboard(page, reporter);
};