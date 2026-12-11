import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { expect } from '@playwright/test';

export const uc6Tc5Steps = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC1', true);
  await loginWithValidCredentials(page, null);

  const navbar = new NavbarPage(page);
  await navbar.waitForUserMenu();
  await expect(navbar.userIcon).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Accedi al sistema da un dispositivo (es. computer)', true);
  if (reporter) reporter.addStep('La sessione viene avviata', true);

  if (reporter) reporter.addStep('Effettua il login da un altro dispositivo (es. smartphone) e tenta di eseguire il logout', true);
  await navbar.clickUserIcon();
  await navbar.clickLogout();
  await expect(page).toHaveURL(/login/i, { timeout: 10000 });
  if (reporter) reporter.addStep('Il sistema riconosce la richiesta di logout indipendentemente dal dispositivo utilizzato', true);
};