import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { expect } from '@playwright/test';

import { precondition as uc1_precondition, step1 as uc1_step1, step2 as uc1_step2, step3 as uc1_step3 } from '../UC1/UC1_TC1.functions.js';

export const precondition = async (page, reporter) => {
  await uc1_precondition(page, null);
  await uc1_step1(page, null);
  await uc1_step2(page, null);
  await uc1_step3(page, null);
  if (reporter) reporter.addStep('Precondition UC1: user authenticated', true);
};

export const step1 = async (page, reporter) => {
  const navbar = new NavbarPage(page);
  await navbar.waitForUserMenu();
  await expect(navbar.userIcon).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Dashboard displayed, user icon visible', true);
};

export const step2 = async (page, reporter) => {
  const navbar = new NavbarPage(page);
  await navbar.clickUserIcon();
  await expect(navbar.logoutSelection).toBeVisible({ timeout: 10000 });
  await navbar.clickLogout();
  if (reporter) reporter.addStep('Clicked user menu and logout', true);
};

export const step3 = async (page, reporter) => {
  const navbar = new NavbarPage(page);
  await expect(navbar.userIcon).toBeHidden({ timeout: 10000 });
  await expect(page).toHaveURL(/login/, { timeout: 10000 });
  if (reporter) reporter.addStep('Logout confirmed, user not authenticated', true);
};