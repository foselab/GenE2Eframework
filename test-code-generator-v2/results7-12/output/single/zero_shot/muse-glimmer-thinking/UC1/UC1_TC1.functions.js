import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

export const ensureNotAuthenticated = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await expect(loginPage.loginLink).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('User is not authenticated, login link is visible', true);
  }
};

export const insertCredentials = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginLink();
  await loginPage.emailInput.waitFor({ state: 'visible', timeout: 15000 });
  await loginPage.fillEmail(process.env.EMAIL);
  await loginPage.fillPassword(process.env.PASSWORD);
  await expect(loginPage.emailInput).toHaveValue(process.env.EMAIL, { timeout: 10000 });
  await expect(loginPage.passwordInput).toHaveValue(process.env.PASSWORD, { timeout: 10000 });
  if (reporter) {
    reporter.addStep(`Credentials inserted for ${process.env.EMAIL}`, true);
  }
};

export const clickLogin = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.loginButton.waitFor({ state: 'visible', timeout: 15000 });
  await loginPage.clickLoginButton();
  await loginPage.waitForAuthentication();
  const navbarPage = new NavbarPage(page);
  await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Login button clicked, user authenticated', true);
  }
};

export const verifySuccess = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await expect(loginPage.errorNotification).toBeHidden({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('No error notification visible, authentication successful', true);
  }
};