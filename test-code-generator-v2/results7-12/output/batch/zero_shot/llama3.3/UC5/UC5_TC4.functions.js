import { test, expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const selectLanguageRepeatedly = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await navbarPage.clickUserIcon();
  await navbarPage.selectItalianLanguage();
  await navbarPage.selectItalianLanguage();
  if (reporter) {
    reporter.addStep('Select language repeatedly', true);
  }
};

export const verifyLanguageSelectedRepeatedly = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await expect(navbarPage.italianLanguageSelection).toHaveClass('active', { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify language selected repeatedly', true);
  }
};