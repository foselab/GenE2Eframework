import { expect } from '@playwright/test';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const precondition = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await expect(loginPage.loginLink).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Precondition: user not authenticated - opened base URL and login link visible', true);
  }
};

export const step1_insertWrongCredentials = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginLink();
  await loginPage.emailInput.waitFor({ state: 'visible', timeout: 15000 });
  const wrongEmail = 'invalid.user@test.com';
  const wrongPassword = 'WrongPass123!';
  await loginPage.fillEmail(wrongEmail);
  await loginPage.fillPassword(wrongPassword);
  await expect(loginPage.emailInput).toHaveValue(wrongEmail, { timeout: 10000 });
  await expect(loginPage.passwordInput).toHaveValue(wrongPassword, { timeout: 10000 });
  if (reporter) {
    reporter.addStep(`Inserted wrong credentials email=${wrongEmail}`, true);
  }
};

export const step2_clickLoginAndExpectError = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginButton();
  await loginPage.waitForErrorMessage();
  await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });
  await expect(loginPage.errorNotification).toHaveText(/./, { timeout: 10000 });
  const errorMsg = await loginPage.getErrorMessage();
  if (reporter) {
    reporter.addStep(`Error message displayed: ${errorMsg}`, true);
  }
};

export const step3_verifyRetryPossible = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.loginButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Login form still visible, retry possible', true);
  }
};