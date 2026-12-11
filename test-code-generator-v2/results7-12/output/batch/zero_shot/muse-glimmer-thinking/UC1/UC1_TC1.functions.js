import { LoginPage } from '../../models/page_object_models/login_page.js';

import { expect } from '@playwright/test';

export const precondition = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  if (reporter) reporter.addStep('Precondition: user not authenticated, opened base URL', true);
};

export const step1 = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginLink();
  await loginPage.emailInput.waitFor({ state: 'visible', timeout: 15000 });
  await loginPage.fillEmail(process.env.EMAIL);
  await loginPage.fillPassword(process.env.PASSWORD);
  await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep(`Inserted valid credentials for ${process.env.EMAIL}`, true);
};

export const step2 = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginButton();
  if (reporter) reporter.addStep('Clicked Login button', true);
};

export const step3 = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.waitForAuthentication();
  await expect(loginPage.errorNotification).toBeHidden({ timeout: 10000 });
  if (reporter) reporter.addStep('User authenticated successfully, no error shown', true);
};