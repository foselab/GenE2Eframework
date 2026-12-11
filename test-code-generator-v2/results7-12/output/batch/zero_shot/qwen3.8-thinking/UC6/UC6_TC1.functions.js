import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { step1_fillCredentials, step2_clickLogin, step3_verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const step1_login = async (page, reporter) => {
  await step1_fillCredentials(page, null);
  await step2_clickLogin(page, null);
  await step3_verifySuccess(page, null);
  if (reporter) {
    reporter.addStep('Accedi al sistema come utente registrato', true);
  }
};

export const step2_clickLogout = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.clickUserIcon();
  if (reporter) {
    reporter.addStep('Clicca sul proprio nome utente in alto a destra e seleziona il tasto "Logout"', true);
  }
};

export const step3_confirmLogout = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.clickLogout();
  await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Conferma l\'intenzione di effettuare il logout e la disconnessione è confermata', true);
  }
};