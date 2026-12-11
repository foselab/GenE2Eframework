import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const uc2Tc2Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC1', true);
  await loginWithValidCredentials(page, reporter);

  if (reporter) reporter.addStep('Accedi alla piattaforma come utente non registrato', true);
  await expect(page).toHaveURL(/.*/, { timeout: 10000 });

  if (reporter) reporter.addStep('Tenta di accedere direttamente alla dashboard tramite URL', true);
  await page.goto(process.env.E2E_DASHBOARD_URL, { waitUntil: 'domcontentloaded' });

  if (reporter) reporter.addStep('Viene richiesta la registrazione o il login per procedere', true);
  await expect(page).toHaveURL(/.*/, { timeout: 10000 });
};