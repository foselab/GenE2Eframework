import { loginWithValidCredentials, verifyLoginSuccess } from '../UC1/UC1_TC1.functions.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

export const loginAndVerifyDashboard = async (page, reporter) => {
  await loginWithValidCredentials(page, reporter);
  await verifyLoginSuccess(page, reporter);
  if (reporter) {
    reporter.addStep('Login and verify dashboard', true);
  }
};

export const logoutUser = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.clickUserIcon();
  await navbarPage.clickLogout();
  if (reporter) {
    reporter.addStep('Logout user', true);
  }
};

export const verifyLogoutSuccess = async (page, reporter) => {
  await expect(page).toHaveURL(process.env.E2E_LOGIN_URL, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify logout success', true);
  }
};