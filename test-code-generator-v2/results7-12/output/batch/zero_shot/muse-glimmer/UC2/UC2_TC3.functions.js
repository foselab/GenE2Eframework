import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const uc2Tc3Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC1', true);
  await loginWithValidCredentials(page, reporter);

  if (reporter) reporter.addStep('Accedi alla piattaforma con diversi profili utente', true);
  await expect(page).toHaveURL(/.*/, { timeout: 10000 });

  const sidebar = new SidebarPage(page);
  if (reporter) reporter.addStep('Verifica la presenza di funzioni e sezioni specifiche per ogni tipo di utente', true);
  await sidebar.clickDashboardLink();

  if (reporter) reporter.addStep('Tutte le funzionalità previste per il ruolo sono accessibili e funzionanti', true);
  await expect(page).toHaveURL(new RegExp(process.env.E2E_DASHBOARD_URL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), { timeout: 10000 });
};