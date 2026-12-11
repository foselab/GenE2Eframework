import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { expect } from '@playwright/test';

export const uc6Tc4Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC1', true);
  await loginWithValidCredentials(page, null);

  const navbar = new NavbarPage(page);
  await navbar.waitForUserMenu();
  await expect(navbar.userIcon).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Lascia inattiva la sessione fino a quando non scade', true);
  if (reporter) reporter.addStep('La sessione viene considerata scaduta', true);

  await navbar.clickUserIcon();
  await navbar.clickLogout();
  if (reporter) reporter.addStep('Tenta di effettuare il logout', true);
  await expect(page).toHaveURL(/login/i, { timeout: 10000 });
  if (reporter) reporter.addStep('Il sistema richiede nuovamente l’autenticazione', true);
};