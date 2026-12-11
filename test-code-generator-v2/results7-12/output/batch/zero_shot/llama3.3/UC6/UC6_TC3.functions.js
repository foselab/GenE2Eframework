import { test, expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { loginWithValidCredentials, verifyLoginSuccess } from '../UC1/UC1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const openMultipleTabs = async (page, reporter) => {
  const newPage = await page.context().newPage();
  await newPage.goto(process.env.E2E_BASE_URL);
  const navbarPage = new NavbarPage(newPage);
  await navbarPage.waitForUserMenu();
  if (reporter) {
    reporter.addStep('Open multiple tabs', true);
  }
};

export const logoutFromOneTab = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.clickUserIcon();
  await navbarPage.clickLogout();
  if (reporter) {
    reporter.addStep('Logout from one tab', true);
  }
};

export const verifyOtherTabsLoggedOut = async (newPage, reporter) => {
  const navbarPage = new NavbarPage(newPage);
  await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify other tabs logged out', true);
  }
};