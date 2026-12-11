import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const step1_enterWrongCredentials = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.fillEmail('wronguser@test.com');
  await loginPage.fillPassword('WrongPass123!');
  if (reporter) {
    reporter.addStep('Inserisci credenziali errate nel form di login', true);
  }
};

export const step2_clickLoginAndAssertError = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginButton();
  await loginPage.waitForErrorMessage();
  const errorMsg = await loginPage.getErrorMessage();
  await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep(`Clicca il tasto "Login" - Messaggio di errore: ${errorMsg}`, true);
  }
};

export const step3_verifyRetryPossible = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.loginButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Visualizza la possibilità di riprovare l\'accesso', true);
  }
};