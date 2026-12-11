import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { insertCredentials, clickLogin, verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const preconditionUC1 = async (page, reporter) => {
  await insertCredentials(page, null);
  await clickLogin(page, null);
  await verifySuccess(page, null);
  if (reporter) {
    reporter.addStep('Precondizione UC1 eseguita: login effettuato', true);
  }
};

export const clickUserIcon = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await navbarPage.clickUserIcon();
  await expect(navbarPage.languageMenu).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Menù utente aperto correttamente', true);
  }
};

export const selectItalianLanguage = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.selectItalianLanguage();
  await navbarPage.waitForUserMenu();
  await expect(navbarPage.italianLanguageSelection).toHaveAttribute('class', /active/, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Lingua italiana selezionata dal menù', true);
  }
};

export const verifyItalianLanguage = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await expect(navbarPage.italianLanguageSelection).toHaveAttribute('class', /active/, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Portale visualizzato in italiano dopo ricaricamento', true);
  }
};