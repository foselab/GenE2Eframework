import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { ensureNotAuthenticated, insertCredentials, clickLogin, verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const accessSystemAsRegisteredUser = async (page, reporter) => {
  await ensureNotAuthenticated(page, null);
  await insertCredentials(page, null);
  await clickLogin(page, null);
  await verifySuccess(page, null);

  const navbarPage = new NavbarPage(page);
  await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
  await page.waitForLoadState('networkidle');

  if (reporter) {
    reporter.addStep('User accessed system as registered user, dashboard visualized, user icon visible', true);
  }
};

export const clickUserNameAndSelectLogout = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await navbarPage.clickUserIcon();
  await expect(navbarPage.logoutSelection).toBeVisible({ timeout: 10000 });
  await navbarPage.clickLogout();
  await page.waitForLoadState('networkidle');

  if (reporter) {
    reporter.addStep('Clicked user name and selected Logout, logout process started', true);
  }
};

export const confirmLogoutIntention = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await expect(navbarPage.userIcon).toBeHidden({ timeout: 10000 });

  await ensureNotAuthenticated(page, null);

  if (reporter) {
    reporter.addStep('Logout confirmed, user is not authenticated and disconnection success is known', true);
  }
};