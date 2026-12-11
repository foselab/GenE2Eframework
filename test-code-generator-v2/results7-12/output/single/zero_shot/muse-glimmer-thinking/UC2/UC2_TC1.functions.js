import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import {
  ensureNotAuthenticated,
  insertCredentials,
  clickLogin,
  verifySuccess
} from '../UC1/UC1_TC1.functions.js';

export const accessPlatformAsRegisteredUser = async (page, reporter) => {
  await ensureNotAuthenticated(page, null);
  await insertCredentials(page, null);
  await clickLogin(page, null);
  await verifySuccess(page, null);

  const navbarPage = new NavbarPage(page);
  await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('User icon visible after authentication, home page loaded', true);
  }
};

export const selectDashboardMenu = async (page, reporter) => {
  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickDashboardLink();

  await page.waitForLoadState('networkidle');

  await expect(page).toHaveURL(/\/pell-ip\/dashboard/, { timeout: 20000 });

  if (reporter) {
    reporter.addStep('Dashboard section opened, URL contains /pell-ip/dashboard', true);
  }
};