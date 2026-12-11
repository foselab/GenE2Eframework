import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

export const openUserMenu = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);

  await navbarPage.clickUserIcon();

  await expect(navbarPage.languageMenu).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Il menu utente è aperto con il selettore della lingua', true);
  }
};

export const selectItalianLanguage = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);

  await navbarPage.selectItalianLanguage();

  await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 10000 });

  if (reporter) {
    reporter.addStep('La lingua italiana è selezionata nel menu', true);
  }
};

export const verifyItalianAfterReload = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);

  await page.reload({ waitUntil: 'domcontentloaded', timeout: 30000 });

  await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 20000 });

  if (reporter) {
    reporter.addStep('Dopo il ricaricamento della pagina la lingua italiana è mantenuta', true);
  }
};
