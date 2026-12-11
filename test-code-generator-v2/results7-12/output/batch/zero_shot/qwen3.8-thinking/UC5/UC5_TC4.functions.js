import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { step1_fillCredentials, step2_clickLogin, step3_verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const step1_loginAndOpenMenu = async (page, reporter) => {
  await step1_fillCredentials(page, null);
  await step2_clickLogin(page, null);
  await step3_verifySuccess(page, null);

  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await navbarPage.clickUserIcon();
  await expect(navbarPage.languageMenu).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Accedi al portale e clicca sul proprio nome utente in alto a destra', true);
  }
};

export const step2_repeatedLanguageChange = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);

  await navbarPage.selectItalianLanguage();
  await page.waitForLoadState('networkidle', { timeout: 20000 });
  await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 10000 });

  await navbarPage.selectEnglishLanguage();
  await page.waitForLoadState('networkidle', { timeout: 20000 });
  await expect(navbarPage.englishLanguageSelection).toHaveClass(/active/, { timeout: 10000 });

  await navbarPage.selectItalianLanguage();
  await page.waitForLoadState('networkidle', { timeout: 20000 });
  await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 10000 });

  if (reporter) {
    reporter.addStep('Seleziona una lingua, poi selezionala nuovamente dopo il ricaricamento della pagina', true);
  }
};

export const step3_verifyLanguagePersisted = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 10000 });

  if (reporter) {
    reporter.addStep('Verifica che il portale rimanga nella lingua selezionata anche dopo più cambi', true);
  }
};