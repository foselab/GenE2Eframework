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

export const step2_selectSpecialCharLanguage = async (page, reporter) => {
  await page.goto(`${process.env.E2E_BASE_URL}/language/fr%20%21%40%23`, { timeout: 20000 });
  await page.waitForLoadState('networkidle', { timeout: 20000 });

  if (reporter) {
    reporter.addStep('Inserisci manualmente una lingua con caratteri speciali nel campo di selezione della lingua', true);
  }
};

export const step3_verifyDefaultLanguage = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 10000 });

  if (reporter) {
    reporter.addStep('Verifica che il portale rimanga nella lingua di default', true);
  }
};