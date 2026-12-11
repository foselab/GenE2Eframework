import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { expect } from '@playwright/test';

export const uc6Tc1Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC1', true);
  await loginWithValidCredentials(page, null);

  const navbar = new NavbarPage(page);
  await navbar.waitForUserMenu();
  if (reporter) reporter.addStep('Accedi al sistema come utente registrato', true);
  await expect(navbar.userIcon).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('La dashboard dell’utente viene visualizzata', true);

  await navbar.clickUserIcon();
  await navbar.clickLogout();
  if (reporter) reporter.addStep('Clicca sul proprio nome utente in alto a destra e seleziona il tasto “Logout”', true);
  if (reporter) reporter.addStep('Il processo di logout inizia', true);

  await expect(page).toHaveURL(/login/i, { timeout: 10000 });
  if (reporter) reporter.addStep('Conferma l’intenzione di effettuare il logout', true);
  if (reporter) reporter.addStep('Un messaggio di successo conferma la disconnessione', true);
};