import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import {
  precondition_notAuthenticated,
  step1_enterCredentials,
  step2_clickLogin,
  step3_verifySuccess
} from '../UC1/UC1_TC1.functions.js';

export const precondition_login = async (page, reporter) => {
  await precondition_notAuthenticated(page, null);
  await step1_enterCredentials(page, null);
  await step2_clickLogin(page, null);
  await step3_verifySuccess(page, null);
  if (reporter) {
    reporter.addStep('Utente autenticato con successo tramite UC1', true);
  }
};

export const step1_clickUserIcon = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await navbarPage.clickUserIcon();
  await expect(navbarPage.languageMenu).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Menù utente apparso correttamente dopo il click sull\'icona', true);
  }
};

export const step2_selectItalian = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.selectItalianLanguage();
  await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Lingua italiana selezionata con successo dal menù a tendina', true);
  }
};

export const step3_verifyItalian = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await expect(navbarPage.italianLanguageSelection).toHaveClass(/active/, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Portale visualizzato in italiano dopo il ricaricamento della pagina', true);
  }
};