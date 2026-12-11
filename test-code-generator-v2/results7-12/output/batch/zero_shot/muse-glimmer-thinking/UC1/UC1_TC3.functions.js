import { LoginPage } from '../../models/page_object_models/login_page.js';

import { expect } from '@playwright/test';

export const precondition = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  if (reporter) reporter.addStep('Precondition: user not authenticated, first access', true);
};

export const step1 = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginLink();
  await loginPage.emailInput.waitFor({ state: 'visible', timeout: 15000 });
  await loginPage.fillEmail(process.env.EMAIL);
  await loginPage.fillPassword(process.env.PASSWORD);
  await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Inserted new password for first access', true);
};

export const step2 = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginButton();
  if (reporter) reporter.addStep('Confirmed new password', true);
};

export const step3 = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.waitForAuthentication();
  await expect(loginPage.errorNotification).toBeHidden({ timeout: 10000 });
  if (reporter) reporter.addStep('User authenticated with new password', true);
};