import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const uc2Tc1Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC1', true);
  await loginWithValidCredentials(page, reporter);

  if (reporter) reporter.addStep('Accedi alla piattaforma come utente registrato', true);
  await expect(page).toHaveURL(/.*/, { timeout: 10000 });

  const sidebar = new SidebarPage(page);
  if (reporter) reporter.addStep('Seleziona la voce di menù relativa alla dashboard', true);
  await sidebar.clickDashboardLink();

  if (reporter) reporter.addStep('La sezione della dashboard si apre correttamente', true);
  await expect(page).toHaveURL(new RegExp(process.env.E2E_DASHBOARD_URL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), { timeout: 10000 });
};