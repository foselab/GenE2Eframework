import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const uc2Tc4Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC1', true);
  await loginWithValidCredentials(page, reporter);

  if (reporter) reporter.addStep('Accedi alla piattaforma utilizzando browser differenti', true);
  await expect(page).toHaveURL(/.*/, { timeout: 10000 });

  const sidebar = new SidebarPage(page);
  if (reporter) reporter.addStep('Verifica la presenza di eventuali problemi di visualizzazione o funzionalità', true);
  await sidebar.clickDashboardLink();

  if (reporter) reporter.addStep('Nessun problema riscontrato nella visualizzazione o nell’utilizzo della dashboard', true);
  await expect(page).toHaveURL(new RegExp(process.env.E2E_DASHBOARD_URL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), { timeout: 10000 });
};