import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const step1_fillCredentials = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.clickLoginLink();
  await loginPage.fillEmail(process.env.EMAIL);
  await loginPage.fillPassword(process.env.PASSWORD);
  await expect(loginPage.emailInput).toHaveValue(process.env.EMAIL, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Inserisci le credenziali corrette nel form di login', true);
  }
};

export const step2_clickLogin = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginButton();
  await expect(loginPage.emailInput).not.toBeVisible({ timeout: 20000 });
  if (reporter) {
    reporter.addStep('Clicca il tasto "Login"', true);
  }
};

export const step3_verifySuccess = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.waitForAuthentication();
  if (reporter) {
    reporter.addStep('Visualizza il messaggio di operazione completata con successo', true);
  }
};