import { LoginPage } from '../../models/page_object_models/login_page.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

export const loginWithValidCredentials = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
  await loginPage.waitForAuthentication();
  if (reporter) {
    reporter.addStep('Login with valid credentials', true);
  }
};

export const verifyLoginSuccess = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify login success', true);
  }
};