import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const runTest = async (page, reporter) => {
  await loginWithValidCredentials(page, null);

  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();

  if (reporter) reporter.addStep('Accedi al portale e clicca sul proprio nome utente in alto a destra', true);
  await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
  await navbarPage.clickUserIcon();
  await expect(navbarPage.languageMenu).toBeVisible({ timeout: 10000 });

  if (reporter) reporter.addStep('Seleziona la lingua inglese dal menù a tendina', true);
  await navbarPage.selectEnglishLanguage();
  await navbarPage.waitForUserMenu();

  if (reporter) reporter.addStep('Verifica che dopo il ricaricamento della pagina, il portale sia visualizzato in inglese', true);
  await expect(await navbarPage.isEnglishLanguageSelected()).toBeTruthy();
  await expect(navbarPage.englishLanguageSelection).toBeVisible({ timeout: 10000 });
};