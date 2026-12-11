import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { insertCredentials, clickLogin, verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const accessSystem = async (page, reporter) => {
  await insertCredentials(page, null);
  await clickLogin(page, null);
  await verifySuccess(page, null);
  if (reporter) {
    reporter.addStep('Accedi al sistema come utente registrato', true);
  }
};

export const clickLogoutButton = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await navbarPage.clickUserIcon();
  await navbarPage.clickLogout();
  if (reporter) {
    reporter.addStep('Clicca sul proprio nome utente in alto a destra e seleziona il tasto “Logout”', true);
  }
};

export const confirmLogout = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await expect(navbarPage.userIcon).toBeHidden({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Conferma l’intenzione di effettuare il logout', true);
  }
};