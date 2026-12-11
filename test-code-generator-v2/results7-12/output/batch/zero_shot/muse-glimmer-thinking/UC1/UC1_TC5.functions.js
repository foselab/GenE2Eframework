import { LoginPage } from '../../models/page_object_models/login_page.js';

import { expect } from '@playwright/test';

export const precondition = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
  await loginPage.waitForAuthentication();
  if (reporter) reporter.addStep('Precondition: user logged in and changing password', true);
};

export const step1 = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.fillEmail(process.env.EMAIL);
  await loginPage.fillPassword('abc!@#$%^&*()');
  await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Inserted password with disallowed characters', true);
};

export const step2 = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginButton();
  if (reporter) reporter.addStep('Confirmed password', true);
};

export const step3 = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.waitForErrorMessage();
  const errorMsg = await loginPage.getErrorMessage();
  await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });
  await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep(`Error for invalid characters displayed: ${errorMsg}`, true);
};