import { test, expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

export const openDashboardAsAuthorizedUser = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma come utente registrato', true);
  }
  await performValidLogin(page, null);

  if (reporter) {
    reporter.addStep('La home page della piattaforma è visibile', true);
  }
  await expect(page).toHaveURL(process.env.E2E_HOME_URL, { timeout: 10000 });

  if (reporter) {
    reporter.addStep('Seleziona la voce di menù relativa alla dashboard', true);
  }
  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickDashboardLink();

  if (reporter) {
    reporter.addStep('La sezione della dashboard si apre correttamente', true);
  }
  await expect(page).toHaveURL(process.env.E2E_DASHBOARD_URL, { timeout: 10000 });
};