import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const step1_enterInvalidPassword = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.clickLoginLink();
  await loginPage.fillEmail(process.env.EMAIL);
  await loginPage.fillPassword('pass@word!#');
  await expect(loginPage.emailInput).toHaveValue(process.env.EMAIL, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Inserisci una password con caratteri non ammessi durante il cambio password', true);
  }
};

export const step2_confirmPassword = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginButton();
  await loginPage.waitForErrorMessage();
  if (reporter) {
    reporter.addStep('Conferma la password', true);
  }
};

export const step3_verifyErrorAndRetry = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  const errorMessage = await loginPage.getErrorMessage();
  await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });
  await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.loginButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep(`Visualizza la possibilità di correggere la password - errore: ${errorMessage}`, true);
  }
};