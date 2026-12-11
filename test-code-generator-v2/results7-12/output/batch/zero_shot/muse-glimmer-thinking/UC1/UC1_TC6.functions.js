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
  await loginPage.fillEmail("admin' --");
  await loginPage.fillPassword(process.env.PASSWORD);
  await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Inserted SQL injection string in username', true);
};

export const step2 = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginButton();
  if (reporter) reporter.addStep('Clicked Login button', true);
};

export const step3 = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.waitForErrorMessage();
  const errorMsg = await loginPage.getErrorMessage();
  await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });
  await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep(`Generic error displayed, system intact: ${errorMsg}`, true);
};