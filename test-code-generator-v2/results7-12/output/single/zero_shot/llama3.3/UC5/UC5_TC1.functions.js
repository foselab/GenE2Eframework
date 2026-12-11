import { loginWithValidCredentials, verifyLoginSuccess } from '../UC1/UC1_TC1.functions.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

export const selectItalianLanguage = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.clickUserIcon();
  await navbarPage.selectItalianLanguage();
  if (reporter) {
    reporter.addStep('Seleziona la lingua italiana dal menù a tendina', true);
  }
};

export const verifyItalianLanguageSelected = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await expect(navbarPage.italianLanguageSelection).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verifica che dopo il ricaricamento della pagina, il portale sia visualizzato in italiano', true);
  }
};