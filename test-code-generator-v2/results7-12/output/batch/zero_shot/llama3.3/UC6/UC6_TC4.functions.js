import { test, expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { loginWithValidCredentials, verifyLoginSuccess } from '../UC1/UC1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const waitSessionTimeout = async (page, reporter) => {
  await new Promise(resolve => setTimeout(resolve, 30000));
  if (reporter) {
    reporter.addStep('Wait session timeout', true);
  }
};

export const tryLogoutAfterSessionTimeout = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.clickUserIcon();
  await navbarPage.clickLogout();
  if (reporter) {
    reporter.addStep('Try logout after session timeout', true);
  }
};

export const verifyLoginRequiredAfterSessionTimeout = async (page, reporter) => {
  await expect(page).toHaveURL(process.env.E2E_LOGIN_URL, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify login required after session timeout', true);
  }
};