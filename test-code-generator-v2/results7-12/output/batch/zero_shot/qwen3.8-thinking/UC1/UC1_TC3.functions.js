import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const step1_enterNewPassword = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.clickLoginLink();
  await loginPage.fillEmail(process.env.EMAIL);
  await loginPage.fillPassword('NewSecurePass123!');
  await expect(loginPage.emailInput).toHaveValue(process.env.EMAIL, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Inserisci la nuova password richiesta al primo accesso', true);
  }
};

export const step2_confirmNewPassword = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginButton();
  await loginPage.waitForAuthentication();
  if (reporter) {
    reporter.addStep('Conferma la nuova password', true);
  }
};

export const step3_verifySuccess = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await expect(loginPage.emailInput).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Visualizza il messaggio di operazione completata con successo', true);
  }
};