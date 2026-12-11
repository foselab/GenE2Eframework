import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

export const enterCredentials = async (page, reporter) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.clickLoginLink();
  await loginPage.fillEmail(process.env.EMAIL);
  await loginPage.fillPassword(process.env.PASSWORD);

  await expect(loginPage.emailInput).toHaveValue(process.env.EMAIL, { timeout: 10000 });
  await expect(loginPage.passwordInput).not.toHaveValue('', { timeout: 10000 });

  if (reporter) {
    reporter.addStep('Le credenziali sono inserite nel form di login', true);
  }
};

export const submitLogin = async (page, reporter) => {
  const loginPage = new LoginPage(page);

  await loginPage.clickLoginButton();
  await loginPage.waitForAuthentication();

  if (reporter) {
    reporter.addStep('L\'utente è autenticato con successo', true);
  }
};

export const verifyAuthenticatedSession = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);

  await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Il menu utente conferma l\'avvenuta autenticazione', true);
  }
};

export const performLogin = async (page, reporter) => {
  await enterCredentials(page, null);
  await submitLogin(page, null);
  await verifyAuthenticatedSession(page, null);
};
