import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const step1_accessWithoutLogin = async (page, reporter) => {
  await page.goto(process.env.E2E_CTS_URL, { waitUntil: 'domcontentloaded', timeout: 30000 });
  const loginPage = new LoginPage(page);
  await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Tenta di accedere direttamente all\'URL della sezione schede censimento senza login', true);
  }
};

export const step2_invalidCredentials = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginButton();
  await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Inserisci credenziali non valide o lascia i campi vuoti', true);
  }
};