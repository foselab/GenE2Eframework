import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { step1_fillCredentials, step2_clickLogin, step3_verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const step1_login = async (page, reporter) => {
  await step1_fillCredentials(page, null);
  await step2_clickLogin(page, null);
  await step3_verifySuccess(page, null);
  if (reporter) {
    reporter.addStep('Accedi al sistema come utente registrato', true);
  }
};

export const step2_simulateSessionExpiry = async (page, reporter) => {
  const context = page.context();
  await context.clearCookies();
  if (reporter) {
    reporter.addStep('Lascia inattiva la sessione fino a quando non scade', true);
  }
};

export const step3_tryLogout = async (page, reporter) => {
  await page.goto(process.env.E2E_BASE_URL);
  await page.waitForLoadState('networkidle');
  const navbarPage = new NavbarPage(page);
  await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Tenta di effettuare il logout e il sistema richiede nuovamente l\'autenticazione', true);
  }
};