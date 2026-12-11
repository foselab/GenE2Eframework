import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import {
  precondition_notAuthenticated,
  step1_enterCredentials,
  step2_clickLogin,
  step3_verifySuccess
} from '../UC1/UC1_TC1.functions.js';

export const step1_login = async (page, reporter) => {
  await precondition_notAuthenticated(page, null);
  await step1_enterCredentials(page, null);
  await step2_clickLogin(page, null);
  await step3_verifySuccess(page, null);
  if (reporter) {
    reporter.addStep('Utente autenticato con successo, dashboard visualizzata', true);
  }
};

export const step2_selectLogout = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await navbarPage.clickUserIcon();
  await expect(navbarPage.logoutSelection).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Menu utente aperto, tasto Logout visibile, processo di logout iniziato', true);
  }
};

export const step3_confirmLogout = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.clickLogout();
  await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Logout confermato, icona utente non più visibile, disconnessione avvenuta', true);
  }
};