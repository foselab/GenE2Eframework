import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const enterInvalidCredentials = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  const invalidPassword = `${process.env.PASSWORD}-non-valida`;

  await loginPage.open();
  await loginPage.clickLoginLink();
  await loginPage.fillEmail(process.env.EMAIL);
  await loginPage.fillPassword(invalidPassword);

  await expect(loginPage.emailInput).toHaveValue(process.env.EMAIL, { timeout: 10000 });
  await expect(loginPage.passwordInput).not.toHaveValue('', { timeout: 10000 });

  if (reporter) {
    reporter.addStep('Le credenziali non valide sono inserite nel form di login', true);
  }
};

export const submitInvalidLogin = async (page, reporter) => {
  const loginPage = new LoginPage(page);

  await loginPage.clickLoginButton();
  await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Il sistema mostra un messaggio di errore per le credenziali non valide', true);
  }
};

export const verifyRetryPossibility = async (page, reporter) => {
  const loginPage = new LoginPage(page);

  await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.loginButton).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Il form di login è disponibile per un nuovo tentativo', true);
  }
};
