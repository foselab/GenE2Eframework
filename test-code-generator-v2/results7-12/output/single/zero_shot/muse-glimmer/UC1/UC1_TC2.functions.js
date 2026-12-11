import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const insertWrongCredentials = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.clickLoginLink();
  await loginPage.emailInput.waitFor({ state: 'visible', timeout: 15000 });
  
  const wrongEmail = 'wrong@example.com';
  const wrongPassword = 'wrongPassword';
  
  await loginPage.fillEmail(wrongEmail);
  await loginPage.fillPassword(wrongPassword);
  
  if (reporter) {
    reporter.addStep('Inserisci credenziali errate nel form di login', true);
  }
};

export const clickLogin = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginButton();
  await loginPage.waitForErrorMessage();
  
  const errorMsg = await loginPage.getErrorMessage();
  await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });
  
  if (reporter) {
    reporter.addStep(`Clicca il tasto "Login" - messaggio errore visualizzato: ${errorMsg}`, true);
  }
};

export const verifyRetryPossibility = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  
  await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.loginButton).toBeVisible({ timeout: 10000 });
  
  if (reporter) {
    reporter.addStep('Visualizza la possibilità di riprovare l’accesso', true);
  }
};