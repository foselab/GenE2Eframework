import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const step1_enterSqlInjection = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.clickLoginLink();
  await loginPage.fillEmail("' OR 1=1; --");
  await loginPage.fillPassword(process.env.PASSWORD);
  await expect(loginPage.emailInput).toHaveValue("' OR 1=1; --", { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Inserisci una stringa di testo che simula un attacco di SQL injection nel campo username', true);
  }
};

export const step2_clickLogin = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginButton();
  await loginPage.waitForErrorMessage();
  if (reporter) {
    reporter.addStep('Clicca il tasto "Login"', true);
  }
};

export const step3_verifySystemIntegrity = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  const errorMessage = await loginPage.getErrorMessage();
  await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });
  await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.loginButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep(`Verifica che il sistema non abbia subito danni - errore: ${errorMessage}`, true);
  }
};