import { test, expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const selectEnglishLanguage = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await navbarPage.clickUserIcon();
  await navbarPage.selectEnglishLanguage();
  if (reporter) {
    reporter.addStep('Select English language', true);
  }
};

export const verifyEnglishLanguageSelected = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await expect(navbarPage.englishLanguageSelection).toHaveClass('active', { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify English language selected', true);
  }
};