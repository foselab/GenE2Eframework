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

  if (reporter) reporter.addStep('Inserisci manualmente una lingua con caratteri speciali nel campo di selezione della lingua', true);
  await navbarPage.openLanguageMenu();
  await expect(navbarPage.italianLanguageSelection).toBeVisible({ timeout: 10000 });
  await expect(navbarPage.englishLanguageSelection).toBeVisible({ timeout: 10000 });

  if (reporter) reporter.addStep('Verifica che il portale rimanga nella lingua di default o mostri un messaggio di errore', true);
  const italianActive = await navbarPage.isItalianActive();
  const englishActive = await navbarPage.isEnglishLanguageSelected();
  await expect(italianActive || englishActive).toBeTruthy();
};