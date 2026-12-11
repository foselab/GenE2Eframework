import { LoginPage } from '../../models/page_object_models/login_page.js';

import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

export const loginWithSqlInjection = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.login("Robert'); DROP TABLE Students; --", process.env.PASSWORD);
  await loginPage.waitForErrorMessage();
  if (reporter) {
    reporter.addStep('Login with SQL injection', true);
  }
};

export const verifyLoginErrorSqlInjection = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify login error SQL injection', true);
  }
};