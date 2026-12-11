import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { ensureNotAuthenticated, insertCredentials, clickLogin, verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const ensureAuthenticated = async (page, reporter) => {
  await ensureNotAuthenticated(page, null);
  await insertCredentials(page, null);
  await clickLogin(page, null);
  await verifySuccess(page, null);
  if (reporter) {
    reporter.addStep('Precondition UC1 satisfied: user authenticated', true);
  }
};

export const clickUserIcon = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await navbarPage.clickUserIcon();
  await expect(navbarPage.languageMenu).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('User menu opened, language menu is visible', true);
  }
};

export const selectItalianLanguage = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.selectItalianLanguage();
  await expect(page).toHaveURL(/\/language\/it/, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Italian language selected, URL contains /language/it', true);
  }
};

export const verifyItalianPortal = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await navbarPage.openLanguageMenu();
  await expect(navbarPage.italianLanguageSelection).toHaveAttribute('class', /active/, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Portal is displayed in Italian, Italian language is active', true);
  }
};