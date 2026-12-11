import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const enterInvalidCredentials = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.clickLoginLink();
  await loginPage.fillEmail(process.env.EMAIL);
  await loginPage.fillPassword('wrong-password-123');
  if (reporter) {
    reporter.addStep('Inserisci credenziali errate nel form di login', true);
  }
};

export const clickLoginButton = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginButton();
  if (reporter) {
    reporter.addStep('Clicca il tasto "Login"', true);
  }
};

export const verifyErrorMessage = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.waitForErrorMessage();
  const errorMessage = await loginPage.getErrorMessage();
  await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('L\'utente visualizza un messaggio di errore relativo alle credenziali', true);
  }
};

export const verifyRetryPossibility = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.loginButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Il sistema consente all\'utente di ripetere il tentativo di login', true);
  }
};