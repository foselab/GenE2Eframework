import { LoginPage } from '../../models/page_object_models/login_page.js';

import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

export const changePassword = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
  await loginPage.waitForAuthentication();
  await loginPage.fillPassword('new-password');
  await loginPage.clickLoginButton();
  await loginPage.waitForAuthentication();
  if (reporter) {
    reporter.addStep('Change password', true);
  }
};

export const verifyPasswordChange = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await expect(loginPage.errorNotification).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify password change', true);
  }
};