import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const insertCredentials = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.clickLoginLink();
  await loginPage.emailInput.waitFor({ state: 'visible', timeout: 15000 });
  await loginPage.fillEmail(process.env.EMAIL);
  await loginPage.fillPassword(process.env.PASSWORD);
  if (reporter) {
    reporter.addStep('Inserisci le credenziali corrette nel form di login', true);
  }
};

export const clickLogin = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginButton();
  if (reporter) {
    reporter.addStep('Clicca il tasto “Login”', true);
  }
};

export const verifySuccess = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.waitForAuthentication();
  await expect(page).toHaveURL(/^(?!.*idp\.smartcityplatform)/, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Visualizza il messaggio di operazione completata con successo', true);
  }
};