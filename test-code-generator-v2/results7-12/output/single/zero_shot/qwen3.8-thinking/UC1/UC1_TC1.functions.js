import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const precondition_notAuthenticated = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await expect(loginPage.loginLink).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Precondition verificata: utente non autenticato, link Login visibile', true);
  }
};

export const step1_enterCredentials = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginLink();
  await loginPage.fillEmail(process.env.EMAIL);
  await loginPage.fillPassword(process.env.PASSWORD);
  await expect(loginPage.emailInput).toHaveValue(process.env.EMAIL, { timeout: 10000 });
  await expect(loginPage.passwordInput).toHaveValue(process.env.PASSWORD, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Credenziali corrette inserite nel form di login', true);
  }
};

export const step2_clickLogin = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginButton();
  await loginPage.waitForAuthentication();
  if (reporter) {
    reporter.addStep('Tasto Login cliccato, autenticazione completata con successo', true);
  }
};

export const step3_verifySuccess = async (page, reporter) => {
  await expect(page).not.toHaveURL(/idp\.smartcityplatform/, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Autenticazione confermata: l\'utente non è più sulla pagina IDP', true);
  }
};