import { test, expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { loginWithValidCredentials, verifyLoginSuccess } from '../UC1/UC1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const loginFromAnotherDevice = async (newPage, reporter) => {
  const loginPage = new LoginPage(newPage);
  await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
  await loginPage.waitForAuthentication();
  if (reporter) {
    reporter.addStep('Login from another device', true);
  }
};

export const tryLogoutFromAnotherDevice = async (newPage, reporter) => {
  const navbarPage = new NavbarPage(newPage);
  await navbarPage.clickUserIcon();
  await navbarPage.clickLogout();
  if (reporter) {
    reporter.addStep('Try logout from another device', true);
  }
};

export const verifyLogoutSuccessFromAnotherDevice = async (newPage, reporter) => {
  await expect(newPage).toHaveURL(process.env.E2E_LOGIN_URL, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify logout success from another device', true);
  }
};