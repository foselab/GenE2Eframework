import { LoginPage } from '../../models/page_object_models/login_page.js';

import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

export const loginWithInvalidCredentials = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.login('invalid-email', 'invalid-password');
  await loginPage.waitForErrorMessage();
  if (reporter) {
    reporter.addStep('Login with invalid credentials', true);
  }
};

export const verifyLoginError = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify login error', true);
  }
};