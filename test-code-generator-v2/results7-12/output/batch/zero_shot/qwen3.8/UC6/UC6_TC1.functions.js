import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

export const performLogout = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);

  if (reporter) {
    reporter.addStep('Accedi al sistema come utente registrato', true);
  }

  await performValidLogin(page, null);

  if (reporter) {
    reporter.addStep('Clicca sul proprio nome utente in alto a destra e seleziona il tasto "Logout"', true);
  }

  await navbarPage.clickUserIcon();
  await navbarPage.clickLogout();

  if (reporter) {
    reporter.addStep('Conferma l’intenzione di effettuare il logout', true);
  }

  await expect(page).toHaveURL(new RegExp(process.env.E2E_LOGIN_URL), { timeout: 10000 });
};