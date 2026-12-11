import { precondition as uc1Precondition } from '../UC1/UC1_TC1.functions.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { expect } from '@playwright/test';

export const precondition = async (page, reporter) => {
  await uc1Precondition(page, null);
  if (reporter) reporter.addStep('Precondition UC1: opened base URL', true);
};

export const step1 = async (page, reporter) => {
  await page.goto(process.env.E2E_CTS_URL, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await expect(page).toHaveURL(new RegExp(process.env.E2E_LOGIN_URL), { timeout: 10000 });
  if (reporter) reporter.addStep('Accesso diretto a schede censimento richiede autenticazione', true);
};

export const step2 = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.emailInput.waitFor({ state: 'visible', timeout: 15000 });
  await loginPage.fillEmail('invalid@example.com');
  await loginPage.fillPassword('wrongpassword');
  await loginPage.clickLoginButton();
  await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Accesso negato con credenziali non valide, messaggio di errore visualizzato', true);
};