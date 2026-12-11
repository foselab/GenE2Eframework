import { test, expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const tryLogoutWithoutAuthentication = async (page, reporter) => {
  await page.goto(process.env.E2E_BASE_URL);
  const navbarPage = new NavbarPage(page);
  await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Try logout without authentication', true);
  }
};

export const verifyLoginRequired = async (page, reporter) => {
  await expect(page).toHaveURL(process.env.E2E_LOGIN_URL, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify login required', true);
  }
};