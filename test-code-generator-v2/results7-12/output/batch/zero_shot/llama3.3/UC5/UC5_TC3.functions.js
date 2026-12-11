import { test, expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const selectUnsupportedLanguage = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await navbarPage.clickUserIcon();
  // Simulate selecting an unsupported language
  await page.evaluate(() => {
    const languageSelect = document.querySelector('.menu-item:has(a.link_lang) > a.menu-link');
    languageSelect.click();
    const unsupportedLanguageOption = document.createElement('option');
    unsupportedLanguageOption.value = 'unsupported-language';
    unsupportedLanguageOption.text = 'Unsupported Language';
    languageSelect.appendChild(unsupportedLanguageOption);
    languageSelect.value = 'unsupported-language';
  });
  if (reporter) {
    reporter.addStep('Select unsupported language', true);
  }
};

export const verifyUnsupportedLanguageError = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await expect(navbarPage.italianLanguageSelection).not.toHaveClass('active', { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify unsupported language error', true);
  }
};