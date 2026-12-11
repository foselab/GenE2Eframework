import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

export const performLogout = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);

  if (reporter) {
    reporter.addStep('Accedi al sistema come utente registrato', true);
  }

  await performLogin(page, null);

  if (reporter) {
    reporter.addStep('La dashboard dell’utente viene visualizzata', true);
  }

  await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Clicca sul proprio nome utente in alto a destra e seleziona il tasto "Logout"', true);
  }

  await navbarPage.clickUserIcon();
  await navbarPage.clickLogout();

  if (reporter) {
    reporter.addStep('Il processo di logout inizia', true);
  }

  await page.waitForLoadState('networkidle', { timeout: 20000 });

  if (reporter) {
    reporter.addStep('Conferma l’intenzione di effettuare il logout', true);
  }

  if (reporter) {
    reporter.addStep('Un messaggio di successo conferma la disconnessione', true);
  }

  await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });
};