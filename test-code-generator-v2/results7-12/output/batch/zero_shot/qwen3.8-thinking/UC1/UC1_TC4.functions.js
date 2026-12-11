import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const step1_leaveUsernameEmpty = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.clickLoginLink();
  await loginPage.fillPassword(process.env.PASSWORD);
  await expect(loginPage.emailInput).toHaveValue('', { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Lascia vuoto il campo username e inserisci una password', true);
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
    reporter.addStep(`Visualizza la possibilità di correggere l'input - errore: ${errorMessage}`, true);
  }
};