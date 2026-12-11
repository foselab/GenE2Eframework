import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const step1_fillWrongCredentials = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.clickLoginLink();
  await loginPage.fillEmail('wronguser@example.com');
  await loginPage.fillPassword('WrongPass123!');
  await expect(loginPage.emailInput).toHaveValue('wronguser@example.com', { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Inserisci credenziali errate nel form di login', true);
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

export const step3_verifyErrorAndRetry = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  const errorMessage = await loginPage.getErrorMessage();
  await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });
  await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.loginButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep(`Visualizza la possibilità di riprovare l'accesso - errore: ${errorMessage}`, true);
  }
};