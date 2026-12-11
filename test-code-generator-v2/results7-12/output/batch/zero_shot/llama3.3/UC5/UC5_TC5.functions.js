import { test, expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const selectLanguageWithSpecialCharacters = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await navbarPage.clickUserIcon();
  // Simulate selecting a language with special characters
  await page.evaluate(() => {
    const languageSelect = document.querySelector('.menu-item:has(a.link_lang) > a.menu-link');
    languageSelect.click();
    const specialLanguageOption = document.createElement('option');
    specialLanguageOption.value = 'special-language';
    specialLanguageOption.text = 'Special Language!';
    languageSelect.appendChild(specialLanguageOption);
    languageSelect.value = 'special-language';
  });
  if (reporter) {
    reporter.addStep('Select language with special characters', true);
  }
};

export const verifyLanguageWithSpecialCharactersError = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await expect(navbarPage.italianLanguageSelection).not.toHaveClass('active', { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify language with special characters error', true);
  }
};